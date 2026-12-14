import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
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

    if (sessionToken) {
      // Clear session from database
      await prisma.user.updateMany({
        where: { sessionToken },
        data: {
          sessionToken: null,
          sessionTokenExpiry: null,
        },
      });
    }

    const response = NextResponse.json({ message: "Logged out" }, { status: 200 });

    // Clear cookies
    response.cookies.set("session_token", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 0,
      path: "/",
    });

    response.cookies.set("user_name", "", {
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 0,
      path: "/",
    });

    response.cookies.set("user_email", "", {
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 0,
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Logout error:", error);
    return NextResponse.json({ error: "Failed to log out" }, { status: 500 });
  }
}
