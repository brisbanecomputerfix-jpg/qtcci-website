import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { hashPassword, setSessionCookie } from "@/lib/auth";
import { sendMembershipApplicationEmails } from "@/lib/mailer";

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
  activities: z.array(z.string()).default([]),
  otherActivity: z.string().max(240).optional(),
  constitutionConsent: z.literal(true),
  portalPassword: z.string().min(8).max(100).optional().or(z.literal("")),
});

export async function POST(req: NextRequest) {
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

    let linkedUser = await prisma.user.findUnique({ where: { email } });
    if (!linkedUser && d.portalPassword && d.portalPassword.length >= 8) {
      const passwordHash = await hashPassword(d.portalPassword);
      linkedUser = await prisma.user.create({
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

      await setSessionCookie({
        userId: linkedUser.id,
        email: linkedUser.email,
        role: linkedUser.role,
      });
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
        userId: linkedUser?.id ?? null,
      },
    });

    try {
      await sendMembershipApplicationEmails(application);
    } catch (mailErr) {
      console.error("[QTCCI Membership] Notification email error:", mailErr);
    }

    return NextResponse.json(
      { application, accountCreated: Boolean(linkedUser && d.portalPassword) },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to submit membership application." },
      { status: 500 }
    );
  }
}
