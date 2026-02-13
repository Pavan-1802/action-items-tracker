import { NextResponse } from "next/server";
import { InferenceClient } from "@huggingface/inference";
import pool from "@/lib/db";

/**
 * Health check endpoint that tests:
 * - Backend API availability
 * - Database connection
 * - LLM (HuggingFace) connection
 */
export async function GET() {
    const healthStatus = {
        backend: { status: "unknown", message: "" },
        database: { status: "unknown", message: "" },
        llm: { status: "unknown", message: "" },
        timestamp: new Date().toISOString(),
    };

    // 1. Backend check (if we're here, backend is running)
    try {
        healthStatus.backend.status = "healthy";
        healthStatus.backend.message = "Backend API is running";
    } catch (error) {
        healthStatus.backend.status = "unhealthy";
        healthStatus.backend.message = error.message;
    }

    // 2. Database check
    try {
        const result = await pool.query("SELECT NOW()");
        if (result.rows.length > 0) {
            healthStatus.database.status = "healthy";
            healthStatus.database.message = `Connected to database at ${result.rows[0].now}`;
        } else {
            healthStatus.database.status = "unhealthy";
            healthStatus.database.message = "Database query returned no results";
        }
    } catch (error) {
        healthStatus.database.status = "unhealthy";
        healthStatus.database.message = error.message;
    }

    // 3. LLM check (HuggingFace API)
    try {
        if (!process.env.HF_TOKEN) {
            throw new Error("HF_TOKEN environment variable is not set");
        }

        const client = new InferenceClient(process.env.HF_TOKEN);

        // Simple test with minimal tokens
        const testCompletion = await client.chatCompletion({
            model: "Qwen/Qwen3-Coder-Next:novita",
            messages: [
                { role: "user", content: "Say 'OK' if you can read this." },
            ],
            max_tokens: 10,
            temperature: 0.1,
        });

        if (testCompletion.choices && testCompletion.choices.length > 0) {
            healthStatus.llm.status = "healthy";
            healthStatus.llm.message = "LLM connection successful (Qwen/Qwen3-Coder-Next via HuggingFace)";
        } else {
            healthStatus.llm.status = "unhealthy";
            healthStatus.llm.message = "LLM returned unexpected response";
        }
    } catch (error) {
        healthStatus.llm.status = "unhealthy";
        healthStatus.llm.message = error.message;
    }

    // Determine overall status
    const allHealthy = Object.values(healthStatus)
        .filter((item) => typeof item === "object" && item.status)
        .every((item) => item.status === "healthy");

    return NextResponse.json(
        {
            overall: allHealthy ? "healthy" : "degraded",
            ...healthStatus,
        },
        { status: allHealthy ? 200 : 503 }
    );
}
