import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { createPasswordResetToken } from "@/lib/auth";
import { sendPasswordResetEmail } from "@/lib/mailer";

const forgotSchema = z.object({
  email: z.string().email(),
});

export async function POST(req: NextRequest) {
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
