import { NextResponse } from "next/server";
import { deleteAccomplishment } from "@/lib/db";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await deleteAccomplishment(id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/accomplishments/[id]", error);
    return NextResponse.json(
      { error: "Failed to delete accomplishment" },
      { status: 500 }
    );
  }
}
