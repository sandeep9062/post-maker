import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * Parse cookies from a request header.
 */
function parseCookies(cookieHeader: string | null): Record<string, string> {
  const cookies: Record<string, string> = {};
  if (!cookieHeader) return cookies;
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx > -1) {
      const key = part.slice(0, idx).trim();
      const value = part.slice(idx + 1).trim();
      cookies[key] = decodeURIComponent(value);
    }
  }
  return cookies;
}

/**
 * Get the currently authenticated user from the request cookies, or null.
 */
export async function getSessionUser(request: Request) {
  const cookies = parseCookies(request.headers.get("cookie"));
  const sessionToken = cookies["session_token"];

  if (!sessionToken) return null;

  const user = await prisma.user.findFirst({
    where: {
      sessionToken,
      sessionTokenExpiry: { gte: new Date() },
    },
    select: {
      id: true,
      email: true,
      name: true,
      subscriptionTier: true,
      createdAt: true,
    },
  });

  return user;
}

/**
 * Type of the user record returned by getSessionUser (prisma findFirst selection).
 */
type SessionUser = NonNullable<Awaited<ReturnType<typeof getSessionUser>>>;

/**
 * Require an authenticated user for an API route.
 * Returns a 401 response if not authenticated.
 *
 * The return type is a discriminated union. Do not destructure before narrowing,
 * or TypeScript loses the correlation between `user` and `response` and the
 * response type becomes `NextResponse | null`. Narrow on the object instead:
 *
 *   const auth = await requireUser(request);
 *   if (!auth.user) return auth.response;
 *   const { user } = auth;
 */
export async function requireUser(request: Request): Promise<
  | { user: SessionUser; response: null }
  | { user: null; response: NextResponse }
> {
  const user = await getSessionUser(request);
  if (!user) {
    return {
      user: null,
      response: NextResponse.json({ error: "Not authenticated" }, { status: 401 }),
    };
  }
  return { user, response: null };
}

/**
 * Get (and lazily create) the delivery settings for a user.
 */
export async function getOrCreateSettings(userId: string) {
  return prisma.deliverySettings.upsert({
    where: { userId },
    update: {},
    create: { userId },
  });
}
