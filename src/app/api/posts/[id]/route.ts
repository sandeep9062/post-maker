import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";

// ---------------------------------------------------------------------------
// PATCH /api/posts/:id
// Updates a post's status (e.g. mark delivered).
//
// Body: { status?: "PENDING" | "RENDERED" | "DELIVERED" }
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
    const validStatuses = ["PENDING", "RENDERED", "DELIVERED"];

    if (!body.status || !validStatuses.includes(body.status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    // Ensure the post belongs to this user
    const existing = await prisma.generatedPost.findFirst({
      where: { id, userId: user.id },
    });

    if (!existing) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    const post = await prisma.generatedPost.update({
      where: { id },
      data: {
        status: body.status,
        deliveredAt: body.status === "DELIVERED" ? new Date() : null,
      },
      include: {
        brand: { select: { businessName: true, primaryColor: true } },
        event: { select: { name: true, date: true } },
      },
    });

    return NextResponse.json(
      {
        post: {
          ...post,
          event: { ...post.event, date: post.event.date.toISOString() },
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("[PATCH /api/posts/:id]", error);
    return NextResponse.json({ error: "Failed to update post." }, { status: 500 });
  }
}
