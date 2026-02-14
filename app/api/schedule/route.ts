import { NextResponse } from "next/server";
import {
  getScheduleForToday,
  createSchedule,
} from "@/lib/db";

export async function GET() {
  try {
    const items = await getScheduleForToday();
    return NextResponse.json(items);
  } catch (error) {
    console.error("GET /api/schedule", error);
    return NextResponse.json(
      { error: "Failed to fetch schedule" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, scheduledAt } = body;
    if (!title || !scheduledAt) {
      return NextResponse.json(
        { error: "title and scheduledAt required" },
        { status: 400 }
      );
    }
    const item = await createSchedule(title, new Date(scheduledAt));
    return NextResponse.json(item);
  } catch (error) {
    console.error("POST /api/schedule", error);
    return NextResponse.json(
      { error: "Failed to create schedule item" },
      { status: 500 }
    );
  }
}
