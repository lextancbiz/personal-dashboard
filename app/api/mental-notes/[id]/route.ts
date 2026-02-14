import { NextResponse } from "next/server";
import { updateMentalNote, deleteMentalNote } from "@/lib/db";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { content } = body;
    if (content == null || typeof content !== "string") {
      return NextResponse.json(
        { error: "content (string) required" },
        { status: 400 }
      );
    }
    await updateMentalNote(id, content.trim());
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("PATCH /api/mental-notes/[id]", error);
    return NextResponse.json(
      { error: "Failed to update mental note" },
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
    await deleteMentalNote(id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/mental-notes/[id]", error);
    return NextResponse.json(
      { error: "Failed to delete mental note" },
      { status: 500 }
    );
  }
}
