import { NextResponse } from "next/server";
import { getMentalNotes, createMentalNote } from "@/lib/db";

export async function GET() {
  try {
    const items = await getMentalNotes();
    return NextResponse.json(items);
  } catch (error) {
    console.error("GET /api/mental-notes", error);
    return NextResponse.json(
      { error: "Failed to fetch mental notes" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { content } = body;
    if (content == null || typeof content !== "string") {
      return NextResponse.json(
        { error: "content (string) required" },
        { status: 400 }
      );
    }
    const item = await createMentalNote(content.trim());
    return NextResponse.json(item);
  } catch (error) {
    console.error("POST /api/mental-notes", error);
    return NextResponse.json(
      { error: "Failed to create mental note" },
      { status: 500 }
    );
  }
}
