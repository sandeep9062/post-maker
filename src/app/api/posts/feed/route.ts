import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { PostStatus } from "@prisma/client";

// ---------------------------------------------------------------------------
// GET /api/posts/feed
// Fetches generated posts for the authenticated user, with optional filters.
//
// Query params:
//   status (optional) - Filter by status: PENDING, RENDERED, DELIVERED
//   limit  (optional) - Max results (default: 50)
//   offset (optional) - Pagination offset (default: 0)
// ---------------------------------------------------------------------------

export async function GET(request: NextRequest) {
  try {
    const auth = await requireUser(request);
    if (!auth.user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }
    const { user } = auth;

    const { searchParams } = new URL(request.url);
    const statusParam = searchParams.get("status") as string | null;
    const limit = Math.min(parseInt(searchParams.get("limit") ?? "50", 10), 200);
    const offset = parseInt(searchParams.get("offset") ?? "0", 10);

    // --- Build where clause ---
    const where: { userId: string; status?: PostStatus } = { userId: user.id };

    if (statusParam) {
      const validStatuses: PostStatus[] = ["PENDING", "RENDERED", "DELIVERED"];
      if (!validStatuses.includes(statusParam as PostStatus)) {
        return NextResponse.json(
          {
            error: `Invalid status. Must be one of: ${validStatuses.join(", ")}`,
          },
          { status: 400 },
        );
      }
      where.status = statusParam as PostStatus;
    }

    // --- Fetch posts ---
    const [posts, total] = await Promise.all([
      prisma.generatedPost.findMany({
        where,
        orderBy: { createdAt: "desc" },
        take: limit,
        skip: offset,
        include: {
          brand: {
            select: {
              id: true,
              businessName: true,
              logoUrl: true,
              primaryColor: true,
            },
          },
          event: {
            select: {
              id: true,
              name: true,
              date: true,
              category: true,
              region: true,
            },
          },
        },
      }),
      prisma.generatedPost.count({ where }),
    ]);

    // --- Format response ---
    const formattedPosts = posts.map((post) => ({
      id: post.id,
      imageUrl: post.imageUrl,
      caption: post.caption,
      status: post.status,
      createdAt: post.createdAt.toISOString(),
      brand: post.brand,
      event: {
        ...post.event,
        date: post.event.date.toISOString(),
      },
    }));

    return NextResponse.json(
      {
        posts: formattedPosts,
        pagination: {
          total,
          limit,
          offset,
          hasMore: offset + limit < total,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("[GET /api/posts/feed]", message);
    return NextResponse.json(
      { error: "Failed to fetch posts feed.", details: message },
      { status: 500 },
    );
  }
}
