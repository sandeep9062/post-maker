import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";

// ---------------------------------------------------------------------------
// GET /api/brand
// Returns the authenticated user's brand profile (first one).
// ---------------------------------------------------------------------------

export async function GET(request: NextRequest) {
  try {
    const auth = await requireUser(request);
    if (!auth.user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }
    const { user } = auth;

    const brand = await prisma.brand.findFirst({
      where: { userId: user.id },
      orderBy: { createdAt: "asc" },
    });

    if (!brand) {
      return NextResponse.json({ brand: null }, { status: 200 });
    }

    return NextResponse.json({ brand }, { status: 200 });
  } catch (error) {
    console.error("[GET /api/brand]", error);
    return NextResponse.json({ error: "Failed to fetch brand." }, { status: 500 });
  }
}

// ---------------------------------------------------------------------------
// PUT /api/brand
// Creates or updates the authenticated user's brand profile.
//
// Body: { businessName, industry?, logoUrl?, primaryColor?, website?, phone? }
// ---------------------------------------------------------------------------

export async function PUT(request: NextRequest) {
  try {
    const auth = await requireUser(request);
    if (!auth.user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }
    const { user } = auth;

    const body = await request.json();
    const { businessName, industry, logoUrl, primaryColor, website, phone } = body;

    if (!businessName) {
      return NextResponse.json({ error: "businessName is required" }, { status: 400 });
    }

    const existing = await prisma.brand.findFirst({
      where: { userId: user.id },
      orderBy: { createdAt: "asc" },
    });

    const brand = existing
      ? await prisma.brand.update({
          where: { id: existing.id },
          data: {
            businessName,
            industry: industry ?? existing.industry,
            logoUrl: logoUrl ?? existing.logoUrl,
            primaryColor: primaryColor ?? existing.primaryColor,
            website: website ?? existing.website,
            phone: phone ?? existing.phone,
          },
        })
      : await prisma.brand.create({
          data: {
            userId: user.id,
            businessName,
            industry: industry ?? null,
            logoUrl: logoUrl ?? null,
            primaryColor: primaryColor ?? "#F5A623",
            website: website ?? null,
            phone: phone ?? null,
          },
        });

    return NextResponse.json({ brand }, { status: 200 });
  } catch (error) {
    console.error("[PUT /api/brand]", error);
    return NextResponse.json({ error: "Failed to save brand." }, { status: 500 });
  }
}
