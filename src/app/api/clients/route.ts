import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";

// ---------------------------------------------------------------------------
// GET /api/clients
// Returns the authenticated agency user's clients.
// ---------------------------------------------------------------------------

export async function GET(request: NextRequest) {
  try {
    const auth = await requireUser(request);
    if (!auth.user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }
    const { user } = auth;

    const clients = await prisma.client.findMany({
      where: { agencyUserId: user.id },
      orderBy: { createdAt: "desc" },
    });

    const formatted = clients.map((c) => ({
      ...c,
      lastDelivery: c.lastDelivery?.toISOString() ?? null,
      createdAt: c.createdAt.toISOString(),
    }));

    return NextResponse.json({ clients: formatted }, { status: 200 });
  } catch (error) {
    console.error("[GET /api/clients]", error);
    return NextResponse.json({ error: "Failed to fetch clients." }, { status: 500 });
  }
}

// ---------------------------------------------------------------------------
// POST /api/clients
// Creates a new client for the authenticated agency user.
//
// Body: { name, email, phone?, businessName? }
// ---------------------------------------------------------------------------

export async function POST(request: NextRequest) {
  try {
    const auth = await requireUser(request);
    if (!auth.user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }
    const { user } = auth;

    const body = await request.json();
    const { name, email, phone, businessName } = body;

    if (!name || !email) {
      return NextResponse.json({ error: "name and email are required" }, { status: 400 });
    }

    const client = await prisma.client.create({
      data: {
        agencyUserId: user.id,
        name,
        email,
        phone: phone ?? null,
        businessName: businessName ?? null,
        status: "PENDING",
      },
    });

    return NextResponse.json({ client }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/clients]", error);
    return NextResponse.json({ error: "Failed to create client." }, { status: 500 });
  }
}
