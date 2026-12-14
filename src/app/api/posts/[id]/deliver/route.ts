import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { sendWhatsAppMessage } from "@/lib/whatsapp";

// ---------------------------------------------------------------------------
// POST /api/posts/:id/deliver
// Manually send a post to the user's WhatsApp number.
//
// This endpoint allows users to trigger a WhatsApp delivery for a specific
// post from the dashboard (useful for testing or re-sending).
// ---------------------------------------------------------------------------

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const auth = await requireUser(request);
    if (!auth.user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }
    const { user } = auth;

    const { id } = await params;

    // Fetch the post with brand and event info
    const post = await prisma.generatedPost.findFirst({
      where: { id, userId: user.id },
      include: {
        brand: { select: { businessName: true } },
        event: { select: { name: true } },
      },
    });

    if (!post) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    if (!post.imageUrl) {
      return NextResponse.json({ error: "Post has no image to deliver" }, { status: 400 });
    }

    // Fetch the user's delivery settings for WhatsApp number
    const settings = await prisma.deliverySettings.upsert({
      where: { userId: user.id },
      update: {},
      create: { userId: user.id },
    });

    if (!settings.whatsappNumber && !process.env.DELIVERY_WEBHOOK_URL) {
      return NextResponse.json(
        {
          error:
            "No WhatsApp number configured. Add your WhatsApp number in Settings, or set DELIVERY_WEBHOOK_URL.",
        },
        { status: 400 },
      );
    }

    // Send the post via WhatsApp
    const result = await sendWhatsAppMessage({
      to: settings.whatsappNumber ?? "",
      imageUrl: post.imageUrl,
      caption: post.caption ?? "",
      postTitle: post.brand?.businessName,
    });

    if (!result.sent) {
      return NextResponse.json(
        {
          error: `WhatsApp delivery failed: ${result.error ?? "Unknown error"}`,
          method: result.method,
        },
        { status: 502 },
      );
    }

    // Update post status to DELIVERED
    const updated = await prisma.generatedPost.update({
      where: { id },
      data: {
        status: "DELIVERED",
        deliveredAt: new Date(),
      },
      include: {
        brand: { select: { businessName: true, primaryColor: true } },
        event: { select: { name: true, date: true } },
      },
    });

    return NextResponse.json(
      {
        success: true,
        method: result.method,
        message:
          result.method === "console"
            ? "Post delivered (dev mode — check server console)"
            : result.method === "webhook"
              ? "Post sent to delivery webhook"
              : "Post delivered to WhatsApp!",
        post: {
          ...updated,
          event: { ...updated.event, date: updated.event.date.toISOString() },
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("[POST /api/posts/:id/deliver]", error);
    return NextResponse.json({ error: "Failed to deliver post." }, { status: 500 });
  }
}
