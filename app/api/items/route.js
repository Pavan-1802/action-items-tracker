import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function POST(request) {
  try {
    const { task, assigned_to, due_date } = await request.json();
    const { rows } = await pool.query("INSERT INTO action_items (task, assigned_to, due_date) VALUES ($1, $2, $3) RETURNING *", [task, assigned_to, due_date]);
    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error("Error inserting action item:", error);
    return NextResponse.json({ error: "Failed to insert action item" }, { status: 500 });
  }
}

export async function GET(request) {
  try {
    const { rows } = await pool.query("SELECT * FROM action_items");
    return NextResponse.json(rows);
  } catch (error) {
    console.error("Error fetching action items:", error);
    return NextResponse.json({ error: "Failed to fetch action items" }, { status: 500 });
  }
}

export async function PATCH(request) {
  try {
    const   { id, status } = await request.json();
    const { rows } = await pool.query("UPDATE action_items SET status = $2 WHERE id = $1", [id, status]);
    return NextResponse.json(rows);
  } catch (error) {
    console.error("Error updating action item status:", error);
    return NextResponse.json({ error: "Failed to update action item status" }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const   { id, task, assigned_to, due_date } = await request.json();
    const { rows } = await pool.query("UPDATE action_items SET task = $2, assigned_to = $3, due_date = $4 WHERE id = $1 RETURNING *", [id, task, assigned_to, due_date]);
    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error("Error updating action item:", error);
    return NextResponse.json({ error: "Failed to update action item" }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const   { id } = await request.json();
    const { rows } = await pool.query("DELETE FROM action_items WHERE id = $1", [id]);
    return NextResponse.json(rows);
  } catch (error) {
    console.error("Error deleting action item:", error);
    return NextResponse.json({ error: "Failed to delete action item" }, { status: 500 });
  }
}