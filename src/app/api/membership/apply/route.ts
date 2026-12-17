import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser, hashPassword, setSessionCookie } from "@/lib/auth";
import { sendMembershipApplicationEmails } from "@/lib/mailer";
import {
  checkRateLimit,
  getClientIp,
  rateLimitResponse,
} from "@/lib/rateLimit";

const applySchema = z.object({
  tier: z.enum(["CORPORATE", "INDIVIDUAL", "STUDENT"]),
  salutation: z.string().max(20).optional(),
  fullName: z.string().min(2).max(120),
  birthDate: z.string().max(40).optional(),
  email: z.string().email(),
  mobilePhone: z.string().min(6).max(40),
  workPhone: z.string().max(40).optional(),
  address: z.string().min(4).max(300),
  companyName: z.string().max(160).optional(),
  position: z.string().max(120).optional(),
  industry: z.string().max(120).optional(),
  educationalInstitution: z.string().max(160).optional(),
  educationalProgram: z.string().max(160).optional(),
  activities: z.array(z.string().max(120)).max(20).default([]),
  otherActivity: z.string().max(240).optional(),
  constitutionConsent: z.literal(true),
  portalPassword: z.string().min(8).max(100).optional().or(z.literal("")),
});

const ONE_HOUR_MS = 60 * 60 * 1000;

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const ipLimit = checkRateLimit(`apply:ip:${ip}`, 5, ONE_HOUR_MS);
  if (!ipLimit.allowed) {
    return rateLimitResponse(ipLimit.retryAfterSec);
  }

  try {
    const body = await req.json();
    const parsed = applySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            "Please complete all required application fields and accept the QTCCI Constitution.",
        },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const email = d.email.trim().toLowerCase();
    const currentUser = await getCurrentUser();

    const existingUser = await prisma.user.findUnique({ where: { email } });
    let linkedUserId: string | null = null;
    let accountCreated = false;

    if (!existingUser && d.portalPassword && d.portalPassword.length >= 8) {
      const passwordHash = await hashPassword(d.portalPassword);
      const createdUser = await prisma.user.create({
        data: {
          email,
          passwordHash,
          fullName: d.fullName.trim(),
          salutation: d.salutation?.trim() || null,
          role: "MEMBER",
          membershipTier: d.tier,
          membershipStatus: "PENDING",
          companyName: d.companyName?.trim() || null,
          position: d.position?.trim() || null,
          industry: d.industry?.trim() || null,
          phone: d.mobilePhone.trim(),
          isDirectoryPublic: false,
        },
      });

      linkedUserId = createdUser.id;
      accountCreated = true;

      await setSessionCookie({
        userId: createdUser.id,
        email: createdUser.email,
        role: createdUser.role,
      });
    } else if (
      existingUser &&
      currentUser &&
      currentUser.email.toLowerCase() === email
    ) {
      linkedUserId = existingUser.id;
    }

    const application = await prisma.membershipApplication.create({
      data: {
        tier: d.tier,
        salutation: d.salutation?.trim() || null,
        fullName: d.fullName.trim(),
        birthDate: d.birthDate?.trim() || null,
        email,
        mobilePhone: d.mobilePhone.trim(),
        workPhone: d.workPhone?.trim() || null,
        address: d.address.trim(),
        companyName: d.companyName?.trim() || null,
        position: d.position?.trim() || null,
        industry: d.industry?.trim() || null,
        educationalInstitution: d.educationalInstitution?.trim() || null,
        educationalProgram: d.educationalProgram?.trim() || null,
        activitiesJson: JSON.stringify(d.activities),
        otherActivity: d.otherActivity?.trim() || null,
        constitutionConsent: true,
        status: "PENDING",
        userId: linkedUserId,
      },
    });

    try {
      await sendMembershipApplicationEmails(application);
    } catch (mailErr) {
      console.error("[QTCCI Membership] Notification email error:", mailErr);
    }

    return NextResponse.json(
      { application, accountCreated },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to submit membership application." },
      { status: 500 }
    );
  }
}
