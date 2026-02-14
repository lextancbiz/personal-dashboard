import { NextResponse } from "next/server";
import { updateTodoCompleted, deleteTodo } from "@/lib/db";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { completed } = body;
    if (typeof completed !== "boolean") {
      return NextResponse.json(
        { error: "completed (boolean) required" },
        { status: 400 }
      );
    }
    await updateTodoCompleted(id, completed);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("PATCH /api/todos/[id]", error);
    return NextResponse.json(
      { error: "Failed to update todo" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await deleteTodo(id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/todos/[id]", error);
    return NextResponse.json(
      { error: "Failed to delete todo" },
      { status: 500 }
    );
  }
}
