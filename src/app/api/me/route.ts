import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    // Get session token from cookies
    const cookieHeader = request.headers.get("cookie") || "";
    const cookies = Object.fromEntries(
      cookieHeader
        .split("; ")
        .filter(Boolean)
        .map((c) => {
          const [key, ...val] = c.split("=");
          return [key, val.join("=")];
        }),
    );

    const sessionToken = cookies["session_token"];

    if (!sessionToken) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    // Find user by session token
    const user = await prisma.user.findFirst({
      where: {
        sessionToken,
        sessionTokenExpiry: {
          gte: new Date(),
        },
      },
      select: {
        id: true,
        email: true,
        name: true,
        subscriptionTier: true,
        createdAt: true,
      },
    });

    if (!user) {
      return NextResponse.json({ error: "Session expired" }, { status: 401 });
    }

    return NextResponse.json({ user }, { status: 200 });
  } catch (error) {
    console.error("Auth check error:", error);
    return NextResponse.json({ error: "Failed to authenticate" }, { status: 500 });
  }
}
