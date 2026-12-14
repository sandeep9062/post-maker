import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendEmail } from "@/lib/email";
import crypto from "crypto";

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    // Find user by email
    const user = await prisma.user.findUnique({
      where: { email },
    });

    // Always return success to prevent email enumeration attacks
    // Even if user doesn't exist, we show the same message
    if (!user) {
      return NextResponse.json(
        { message: "If an account exists with that email, we've sent reset instructions." },
        { status: 200 },
      );
    }

    // Generate reset token
    const resetToken = crypto.randomBytes(32).toString("hex");
    const resetTokenExpiry = new Date();
    resetTokenExpiry.setHours(resetTokenExpiry.getHours() + 1); // Token expires in 1 hour

    // Save token to user
    await prisma.user.update({
      where: { email },
      data: {
        resetToken,
        resetTokenExpiry,
      },
    });

    // Send password reset email
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const resetUrl = `${appUrl}/reset-password?token=${resetToken}`;

    await sendEmail({
      to: user.email,
      subject: "Reset your Postmark password",
      html: `
        <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto; padding: 24px;">
          <h2 style="color: #1B1B3A;">Reset your password</h2>
          <p style="color: #555; line-height: 1.6;">
            We received a request to reset your Postmark Deliveries password.
            Click the button below to set a new password:
          </p>
          <a href="${resetUrl}"
             style="display: inline-block; background: #F5A623; color: #1B1B3A;
                    font-weight: bold; padding: 12px 24px; border-radius: 6px;
                    text-decoration: none; margin: 16px 0;">
            Reset Password
          </a>
          <p style="color: #999; font-size: 12px; margin-top: 24px;">
            This link expires in 1 hour. If you didn't request this, you can safely ignore this email.
          </p>
          <p style="color: #999; font-size: 12px;">
            Or copy this link: ${resetUrl}
          </p>
        </div>
      `,
      text: `Reset your Postmark password. Visit: ${resetUrl}`,
    });

    return NextResponse.json(
      { message: "If an account exists with that email, we've sent reset instructions." },
      { status: 200 },
    );
  } catch (error) {
    console.error("Forgot password error:", error);
    return NextResponse.json(
      { error: "Failed to process request. Please try again." },
      { status: 500 },
    );
  }
}
