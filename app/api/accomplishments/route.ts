import { NextResponse } from "next/server";
import { getAccomplishments, createAccomplishment } from "@/lib/db";

export async function GET() {
  try {
    const items = await getAccomplishments();
    return NextResponse.json(items);
  } catch (error) {
    console.error("GET /api/accomplishments", error);
    return NextResponse.json(
      { error: "Failed to fetch accomplishments" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, category, occurredAt } = body;
    if (!title || !occurredAt) {
      return NextResponse.json(
        { error: "title and occurredAt required" },
        { status: 400 }
      );
    }
    const item = await createAccomplishment(
      title,
      category ?? null,
      occurredAt
    );
    return NextResponse.json(item);
  } catch (error) {
    console.error("POST /api/accomplishments", error);
    return NextResponse.json(
      { error: "Failed to create accomplishment" },
      { status: 500 }
    );
  }
}
