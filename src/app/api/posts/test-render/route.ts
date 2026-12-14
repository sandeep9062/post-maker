import { NextRequest, NextResponse } from "next/server";
import { generateBrandedBanner } from "@/lib/image-engine";
import { generateFestiveCaption } from "@/lib/ai-caption";
import { uploadPostImage } from "@/lib/storage";
import { prisma } from "@/lib/prisma";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface TestRenderBody {
  userId: string;
  brandId: string;
  eventId: string;
}

// ---------------------------------------------------------------------------
// POST /api/posts/test-render
// Instantly renders a sample post on demand and returns the image URL + caption.
// ---------------------------------------------------------------------------

export async function POST(request: NextRequest) {
  try {
    const body: TestRenderBody = await request.json();

    // --- Validation ---
    if (!body.userId || !body.brandId || !body.eventId) {
      return NextResponse.json(
        { error: "Missing required fields: userId, brandId, eventId" },
        { status: 400 },
      );
    }

    // --- Fetch related records ---
    const [brand, event, user] = await Promise.all([
      prisma.brand.findUnique({ where: { id: body.brandId } }),
      prisma.event.findUnique({ where: { id: body.eventId } }),
      prisma.user.findUnique({ where: { id: body.userId } }),
    ]);

    if (!brand) {
      return NextResponse.json({ error: "Brand not found." }, { status: 404 });
    }

    if (!event) {
      return NextResponse.json({ error: "Event not found." }, { status: 404 });
    }

    if (!user) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    if (!event.backgroundTemplateUrl) {
      return NextResponse.json(
        { error: "Event has no background template configured." },
        { status: 400 },
      );
    }

    // --- Generate the branded banner ---
    const banner = await generateBrandedBanner({
      backgroundUrl: event.backgroundTemplateUrl,
      logoUrl: brand.logoUrl ?? undefined,
      businessName: brand.businessName,
      primaryColor: brand.primaryColor,
      contactInfo: brand.phone ?? brand.website ?? undefined,
    });

    // --- Upload to storage ---
    const { url: imageUrl } = await uploadPostImage(
      banner.buffer,
      body.userId,
      body.brandId,
      body.eventId,
    );

    // --- Generate AI caption ---
    const caption = await generateFestiveCaption({
      businessName: brand.businessName,
      industry: brand.industry ?? "local business",
      eventName: event.name,
    });

    // --- Save as a generated post record ---
    const post = await prisma.generatedPost.create({
      data: {
        userId: body.userId,
        brandId: body.brandId,
        eventId: body.eventId,
        imageUrl,
        caption,
        status: "RENDERED",
      },
    });

    return NextResponse.json(
      {
        message: "Test post rendered successfully.",
        post: {
          id: post.id,
          imageUrl: post.imageUrl,
          caption: post.caption,
          status: post.status,
          createdAt: post.createdAt.toISOString(),
        },
      },
      { status: 200 },
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("[POST /api/posts/test-render]", message);
    return NextResponse.json(
      { error: "Failed to render test post.", details: message },
      { status: 500 },
    );
  }
}
