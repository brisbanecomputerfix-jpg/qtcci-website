import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { createPasswordResetToken } from "@/lib/auth";
import { sendPasswordResetEmail } from "@/lib/mailer";
import {
  checkRateLimit,
  getClientIp,
  rateLimitResponse,
} from "@/lib/rateLimit";

const forgotSchema = z.object({
  email: z.string().email(),
});

const FIFTEEN_MINUTES_MS = 15 * 60 * 1000;

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const ipLimit = checkRateLimit(`forgot:ip:${ip}`, 15, FIFTEEN_MINUTES_MS);
  if (!ipLimit.allowed) {
    return rateLimitResponse(ipLimit.retryAfterSec);
  }

  try {
    const body = await req.json();
    const parsed = forgotSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const email = parsed.data.email.trim().toLowerCase();
    const pairLimit = checkRateLimit(
      `forgot:pair:${ip}:${email}`,
      5,
      FIFTEEN_MINUTES_MS
    );
    if (!pairLimit.allowed) {
      return rateLimitResponse(pairLimit.retryAfterSec);
    }

    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true, email: true, fullName: true },
    });

    if (user) {
      try {
        const rawToken = await createPasswordResetToken(user.id, 1);
        const siteUrl = (
          process.env.NEXT_PUBLIC_SITE_URL || "https://qtcci.org.au"
        ).replace(/\/+$/, "");
        const resetUrl = `${siteUrl}/reset-password?token=${rawToken}`;
        await sendPasswordResetEmail({
          to: user.email,
          fullName: user.fullName,
          resetUrl,
        });
      } catch (err) {
        console.error("[QTCCI Forgot Password] Failed to send reset email:", err);
      }
    }

    return NextResponse.json({
      message:
        "If an account exists for that email address, a password reset link has been sent.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process password reset request." },
      { status: 500 }
    );
  }
}
