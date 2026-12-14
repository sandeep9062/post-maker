import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";

// ---------------------------------------------------------------------------
// GET /api/dashboard/stats
// Returns stats for the authenticated user's dashboard.
// ---------------------------------------------------------------------------

export async function GET(request: NextRequest) {
  try {
    const auth = await requireUser(request);
    if (!auth.user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }
    const { user } = auth;

    const [totalPosts, delivered, rendered, pending, upcomingEvents, brand, settings] =
      await Promise.all([
        prisma.generatedPost.count({ where: { userId: user.id } }),
        prisma.generatedPost.count({ where: { userId: user.id, status: "DELIVERED" } }),
        prisma.generatedPost.count({ where: { userId: user.id, status: "RENDERED" } }),
        prisma.generatedPost.count({ where: { userId: user.id, status: "PENDING" } }),
        prisma.event.count({
          where: { date: { gte: new Date() } },
        }),
        prisma.brand.findFirst({
          where: { userId: user.id },
          orderBy: { createdAt: "asc" },
          select: {
            id: true,
            businessName: true,
            industry: true,
            logoUrl: true,
            primaryColor: true,
            website: true,
            phone: true,
          },
        }),
        prisma.deliverySettings.upsert({
          where: { userId: user.id },
          update: {},
          create: { userId: user.id },
        }),
      ]);

    // Upcoming deliveries (rendered/pending posts ordered by event date)
    const upcomingDeliveries = await prisma.generatedPost.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 6,
      include: {
        brand: { select: { businessName: true, primaryColor: true, logoUrl: true } },
        event: { select: { name: true, date: true, category: true, region: true } },
      },
    });

    const formatted = upcomingDeliveries.map((p) => ({
      id: p.id,
      imageUrl: p.imageUrl,
      caption: p.caption,
      status: p.status,
      createdAt: p.createdAt.toISOString(),
      brand: p.brand,
      event: { ...p.event, date: p.event.date.toISOString() },
    }));

    return NextResponse.json(
      {
        stats: { totalPosts, delivered, rendered, pending, upcomingEvents },
        brand,
        settings,
        upcomingDeliveries: formatted,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("[GET /api/dashboard/stats]", error);
    return NextResponse.json({ error: "Failed to fetch dashboard stats." }, { status: 500 });
  }
}
