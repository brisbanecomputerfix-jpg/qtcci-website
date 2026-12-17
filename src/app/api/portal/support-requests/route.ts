import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { isActiveMember } from "@/lib/accessControl";
import { sendSupportRequestEmails } from "@/lib/mailer";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, rateLimitResponse } from "@/lib/rateLimit";

const supportRequestSchema = z.object({
  requestType: z.enum([
    "VISA_INVITATION_LETTER",
    "CERTIFICATE_OF_ORIGIN_ASSIST",
    "B2B_INTRO",
    "DELEGATION_LETTER",
    "GENERAL_SUPPORT",
  ]),
  subject: z.string().min(4).max(160),
  travelerName: z.string().max(120).optional().nullable(),
  passportNumberLast4: z.string().max(10).optional().nullable(),
  travelDates: z.string().max(120).optional().nullable(),
  destinationCity: z.string().max(120).optional().nullable(),
  counterpartyOrg: z.string().max(160).optional().nullable(),
  details: z.string().min(10).max(3000),
  urgency: z.enum(["STANDARD", "URGENT"]).default("STANDARD"),
});

const ONE_HOUR_MS = 60 * 60 * 1000;

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Please sign in first." }, { status: 401 });
  }
  if (!isActiveMember(user)) {
    return NextResponse.json(
      { error: "Only Active QTCCI members can submit Chamber Support requests." },
      { status: 403 }
    );
  }

  const userLimit = checkRateLimit(`support:user:${user.id}`, 10, ONE_HOUR_MS);
  if (!userLimit.allowed) {
    return rateLimitResponse(userLimit.retryAfterSec);
  }

  try {
    const body = await req.json();
    const parsed = supportRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please complete all required fields (minimum 10 characters in details)." },
        { status: 400 }
      );
    }

    const year = new Date().getFullYear();
    const suffix = crypto.randomBytes(2).toString("hex").toUpperCase();
    const referenceCode = `QTCCI-SUP-${year}-${suffix}`;

    const created = await prisma.chamberSupportRequest.create({
      data: {
        userId: user.id,
        requestType: parsed.data.requestType,
        subject: parsed.data.subject.trim(),
        travelerName: parsed.data.travelerName?.trim() || null,
        passportNumberLast4: parsed.data.passportNumberLast4?.trim() || null,
        travelDates: parsed.data.travelDates?.trim() || null,
        destinationCity: parsed.data.destinationCity?.trim() || null,
        counterpartyOrg: parsed.data.counterpartyOrg?.trim() || null,
        details: parsed.data.details.trim(),
        urgency: parsed.data.urgency,
        status: "SUBMITTED",
        referenceCode,
      },
    });

    await sendSupportRequestEmails({
      referenceCode: created.referenceCode,
      requestType: created.requestType,
      subject: created.subject,
      urgency: created.urgency,
      details: created.details,
      memberName: user.fullName,
      memberEmail: user.email,
      companyName: user.companyName,
      travelerName: created.travelerName,
      travelDates: created.travelDates,
      destinationCity: created.destinationCity,
      counterpartyOrg: created.counterpartyOrg,
    });

    return NextResponse.json({ supportRequest: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to log Chamber support request." },
      { status: 500 }
    );
  }
}
