import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { consumePasswordResetToken } from "@/lib/auth";

const resetSchema = z.object({
  token: z.string().min(20).max(200),
  password: z.string().min(8).max(120),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = resetSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            "Please provide a valid reset token and a new password (minimum 8 characters).",
        },
        { status: 400 }
      );
    }

    const ok = await consumePasswordResetToken(
      parsed.data.token,
      parsed.data.password
    );
    if (!ok) {
      return NextResponse.json(
        {
          error:
            "This password reset link is invalid or has expired. Please request a new one.",
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      message: "Your password has been updated. You can now sign in.",
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to reset password." },
      { status: 500 }
    );
  }
}
