import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// ---------------------------------------------------------------------------
// GET /api/events
// Returns the festival calendar (all events, optionally future-only).
//
// Query params:
//   upcoming=true|false (default: false - returns all)
// ---------------------------------------------------------------------------

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const upcomingOnly = searchParams.get("upcoming") === "true";

    const events = await prisma.event.findMany({
      where: upcomingOnly ? { date: { gte: new Date() } } : undefined,
      orderBy: { date: "asc" },
      take: 100,
    });

    const formatted = events.map((e) => ({
      ...e,
      date: e.date.toISOString(),
    }));

    return NextResponse.json({ events: formatted }, { status: 200 });
  } catch (error) {
    console.error("[GET /api/events]", error);
    return NextResponse.json({ error: "Failed to fetch events." }, { status: 500 });
  }
}
