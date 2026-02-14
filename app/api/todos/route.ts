import { NextResponse } from "next/server";
import { getTodos, createTodo } from "@/lib/db";

export async function GET() {
  try {
    const items = await getTodos();
    return NextResponse.json(items);
  } catch (error) {
    console.error("GET /api/todos", error);
    return NextResponse.json(
      { error: "Failed to fetch todos" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, priority } = body;
    if (!title) {
      return NextResponse.json(
        { error: "title required" },
        { status: 400 }
      );
    }
    const validPriority =
      priority === "low" || priority === "high" ? priority : "medium";
    const item = await createTodo(title, validPriority);
    return NextResponse.json(item);
  } catch (error) {
    console.error("POST /api/todos", error);
    return NextResponse.json(
      { error: "Failed to create todo" },
      { status: 500 }
    );
  }
}
