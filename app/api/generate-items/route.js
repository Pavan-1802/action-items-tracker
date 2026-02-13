import { NextResponse } from "next/server";
import { InferenceClient } from "@huggingface/inference";
import pool from "@/lib/db";

const client = new InferenceClient(process.env.HF_TOKEN);

export async function POST(request) {
  try {
    const { transcript } = await request.json();

    if (!transcript) {
      return NextResponse.json(
        { error: "Missing 'transcript' in request body" },
        { status: 400 }
      );
    }

    const systemPrompt = `
      You are an advanced action-item extraction system.

      Your task is to analyze the provided meeting transcript and extract all clear, actionable tasks.

      INSTRUCTIONS:

      1. Identify only explicit, actionable tasks (no vague intentions or general discussions).
      2. For each task, extract:
         - "task": A concise but complete description of the action item.
         - "assignedTo": The full name of the responsible person. If not specified, use null.
         - "dueDate": 
          - If a specific date is mentioned, convert it to ISO 8601 format (YYYY-MM-DD).
          - If a relative date is mentioned (e.g., "next Friday", "in two weeks"), resolve it based on the date stated in the transcript.
          - If no due date is mentioned, generate a reasonable due date based on the transcript date.
          - The date MUST be compatible with a CockroachDB DATE column (YYYY-MM-DD only).
          - If a due date truly cannot be inferred, use null.

      OUTPUT REQUIREMENTS:

      - Output valid JSON only.
      - Do NOT include explanations, markdown formatting, or extra text.
      - The output must be a JSON array of objects in this exact structure:

      [
        {
          "task": "string",
          "assignedTo": "string or null",
          "dueDate": "YYYY-MM-DD or null"
        }
      ]

      QUALITY RULES:

      - Do not hallucinate tasks.
      - Do not merge separate tasks into one.
      - Keep task descriptions clear and specific.
      - Ensure strict JSON validity (no trailing commas, no comments).

      Now analyze the following transcript:
    `;

    const chatCompletion = await client.chatCompletion({
      model: "Qwen/Qwen3-Coder-Next:novita",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: transcript },
      ],
      max_tokens: 1024,
      temperature: 0.1,
    });

    const rawContent = chatCompletion.choices[0].message.content;

    let jsonString = rawContent;

    if (jsonString.includes("```")) {
      jsonString = jsonString.replace(/```json/g, "").replace(/```/g, "");
    }

    let actionItems;
    try {
      actionItems = JSON.parse(jsonString);
    } catch (parseError) {
      console.error("JSON Parse Error:", parseError);
      console.error("Raw content was:", rawContent);
      return NextResponse.json(
        { error: "Model returned invalid JSON", raw: rawContent },
        { status: 500 }
      );
    }

    const insertedRows = await Promise.all(
      actionItems.map((item) =>
        pool.query(
          "INSERT INTO action_items (task, assigned_to, due_date) VALUES ($1, $2, $3) RETURNING *",
          [item.task, item.assignedTo, item.dueDate]
        )
      )
    );

    const rows = insertedRows.map((r) => r.rows[0]);

    return NextResponse.json(rows);

  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: "Failed to process transcript" },
      { status: 500 }
    );
  }
}