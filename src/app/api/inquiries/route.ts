import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { sendInquiryNotificationEmails } from "@/lib/mailer";
import {
  checkRateLimit,
  getClientIp,
  rateLimitResponse,
} from "@/lib/rateLimit";

const inquirySchema = z.object({
  source: z.enum(["CONTACT", "SEMINAR", "SERVICE"]).default("CONTACT"),
  fullName: z.string().min(2).max(120),
  email: z.string().email(),
  phone: z.string().max(40).optional(),
  subject: z.string().min(2).max(180),
  message: z.string().min(4).max(3000),
});

const FIFTEEN_MINUTES_MS = 15 * 60 * 1000;

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const ipLimit = checkRateLimit(`inquiry:ip:${ip}`, 6, FIFTEEN_MINUTES_MS);
  if (!ipLimit.allowed) {
    return rateLimitResponse(ipLimit.retryAfterSec);
  }

  try {
    const body = await req.json();
    const parsed = inquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please provide your name, valid email, subject, and message." },
        { status: 400 }
      );
    }

    const inquiry = await prisma.inquiry.create({
      data: {
        source: parsed.data.source,
        fullName: parsed.data.fullName.trim(),
        email: parsed.data.email.trim().toLowerCase(),
        phone: parsed.data.phone?.trim() || null,
        subject: parsed.data.subject.trim(),
        message: parsed.data.message.trim(),
        status: "NEW",
      },
    });

    try {
      await sendInquiryNotificationEmails(inquiry);
    } catch (mailErr) {
      console.error("[QTCCI Inquiries] Notification email error:", mailErr);
    }

    return NextResponse.json({ inquiry }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to save inquiry." },
      { status: 500 }
    );
  }
}
