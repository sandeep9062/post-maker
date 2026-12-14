import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface BrandSetupBody {
  userId: string;
  businessName: string;
  industry?: string;
  logoUrl?: string;
  primaryColor?: string;
  website?: string;
  phone?: string;
}

// ---------------------------------------------------------------------------
// POST /api/brand/setup
// Upserts a brand configuration for the given user.
// ---------------------------------------------------------------------------

export async function POST(request: NextRequest) {
  try {
    const body: BrandSetupBody = await request.json();

    // --- Validation ---
    if (!body.userId) {
      return NextResponse.json({ error: "Missing required field: userId" }, { status: 400 });
    }

    if (!body.businessName) {
      return NextResponse.json({ error: "Missing required field: businessName" }, { status: 400 });
    }

    // --- Verify user exists ---
    const user = await prisma.user.findUnique({
      where: { id: body.userId },
    });

    if (!user) {
      return NextResponse.json(
        { error: "User not found. Create the user record first." },
        { status: 404 },
      );
    }

    // --- Upsert brand ---
    const brand = await prisma.brand.upsert({
      where: {
        userId_businessName: {
          userId: body.userId,
          businessName: body.businessName,
        },
      },
      update: {
        industry: body.industry ?? null,
        logoUrl: body.logoUrl ?? null,
        primaryColor: body.primaryColor ?? "#F5A623",
        website: body.website ?? null,
        phone: body.phone ?? null,
      },
      create: {
        userId: body.userId,
        businessName: body.businessName,
        industry: body.industry ?? null,
        logoUrl: body.logoUrl ?? null,
        primaryColor: body.primaryColor ?? "#F5A623",
        website: body.website ?? null,
        phone: body.phone ?? null,
      },
    });

    return NextResponse.json(
      {
        message: "Brand configuration saved successfully.",
        brand: {
          id: brand.id,
          businessName: brand.businessName,
          industry: brand.industry,
          logoUrl: brand.logoUrl,
          primaryColor: brand.primaryColor,
          website: brand.website,
          phone: brand.phone,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("[POST /api/brand/setup]", message);
    return NextResponse.json(
      { error: "Failed to save brand configuration.", details: message },
      { status: 500 },
    );
  }
}
