import { NextResponse } from "next/server";
import { deleteSchedule } from "@/lib/db";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await deleteSchedule(id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/schedule/[id]", error);
    return NextResponse.json(
      { error: "Failed to delete schedule item" },
      { status: 500 }
    );
  }
}
