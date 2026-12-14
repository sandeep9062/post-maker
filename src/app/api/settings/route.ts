import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";

// ---------------------------------------------------------------------------
// GET /api/settings
// Returns the authenticated user's delivery settings.
// ---------------------------------------------------------------------------

export async function GET(request: NextRequest) {
  try {
    const auth = await requireUser(request);
    if (!auth.user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }
    const { user } = auth;

    const settings = await prisma.deliverySettings.upsert({
      where: { userId: user.id },
      update: {},
      create: { userId: user.id },
    });

    return NextResponse.json({ settings }, { status: 200 });
  } catch (error) {
    console.error("[GET /api/settings]", error);
    return NextResponse.json({ error: "Failed to fetch settings." }, { status: 500 });
  }
}

// ---------------------------------------------------------------------------
// PUT /api/settings
// Updates the authenticated user's delivery settings.
// ---------------------------------------------------------------------------

export async function PUT(request: NextRequest) {
  try {
    const auth = await requireUser(request);
    if (!auth.user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }
    const { user } = auth;

    const body = await request.json();
    const {
      deliveryTime,
      timezone,
      whatsappNumber,
      backupEmail,
      formats,
      autoRegenerate,
      emailNotifications,
      whatsappNotifications,
    } = body;

    const settings = await prisma.deliverySettings.upsert({
      where: { userId: user.id },
      update: {
        ...(deliveryTime !== undefined ? { deliveryTime } : {}),
        ...(timezone !== undefined ? { timezone } : {}),
        ...(whatsappNumber !== undefined ? { whatsappNumber } : {}),
        ...(backupEmail !== undefined ? { backupEmail } : {}),
        ...(formats !== undefined ? { formats } : {}),
        ...(autoRegenerate !== undefined ? { autoRegenerate } : {}),
        ...(emailNotifications !== undefined ? { emailNotifications } : {}),
        ...(whatsappNotifications !== undefined ? { whatsappNotifications } : {}),
      },
      create: {
        userId: user.id,
        deliveryTime: deliveryTime ?? "08:00",
        timezone: timezone ?? "Asia/Kolkata",
        whatsappNumber: whatsappNumber ?? null,
        backupEmail: backupEmail ?? null,
        formats: formats ?? ["1:1 square", "9:16 story"],
        autoRegenerate: autoRegenerate ?? true,
        emailNotifications: emailNotifications ?? true,
        whatsappNotifications: whatsappNotifications ?? true,
      },
    });

    return NextResponse.json({ settings }, { status: 200 });
  } catch (error) {
    console.error("[PUT /api/settings]", error);
    return NextResponse.json({ error: "Failed to save settings." }, { status: 500 });
  }
}
