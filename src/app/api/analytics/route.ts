import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { type, path } = body;

    if (!type) {
      return NextResponse.json(
        { error: "Event type is required" },
        { status: 400 }
      );
    }

    await prisma.analyticsEvent.create({
      data: {
        type,
        path: path || null,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error saving analytics event:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
