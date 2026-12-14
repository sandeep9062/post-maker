import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";

// ---------------------------------------------------------------------------
// PATCH /api/clients/:id
// Updates a client (status, phone, businessName, etc.)
//
// Body: { name?, email?, phone?, businessName?, status? }
// ---------------------------------------------------------------------------

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const auth = await requireUser(request);
    if (!auth.user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }
    const { user } = auth;

    const { id } = await params;

    const body = await request.json();
    const updateData: Record<string, unknown> = {};

    if (body.name !== undefined) updateData.name = body.name;
    if (body.email !== undefined) updateData.email = body.email;
    if (body.phone !== undefined) updateData.phone = body.phone;
    if (body.businessName !== undefined) updateData.businessName = body.businessName;
    if (body.status !== undefined) {
      const validStatuses = ["ACTIVE", "INACTIVE", "PENDING"];
      if (!validStatuses.includes(body.status)) {
        return NextResponse.json({ error: "Invalid status" }, { status: 400 });
      }
      updateData.status = body.status;
    }

    // Ensure the client belongs to this user
    const existing = await prisma.client.findFirst({
      where: { id, agencyUserId: user.id },
    });

    if (!existing) {
      return NextResponse.json({ error: "Client not found" }, { status: 404 });
    }

    const client = await prisma.client.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json({ client }, { status: 200 });
  } catch (error) {
    console.error("[PATCH /api/clients/:id]", error);
    return NextResponse.json({ error: "Failed to update client." }, { status: 500 });
  }
}
