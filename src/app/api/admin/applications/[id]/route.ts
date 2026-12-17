import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  createPasswordResetToken,
  generateNextMemberNumber,
  getCurrentUser,
  hashPassword,
} from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { sendMembershipDecisionEmail } from "@/lib/mailer";

const actionSchema = z.object({
  status: z.enum(["APPROVED", "REJECTED"]),
  adminNotes: z.string().max(500).optional(),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await getCurrentUser();
  if (!admin || admin.role !== "ADMIN") {
    return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  }

  const { id } = await context.params;
  const body = await req.json();
  const parsed = actionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid review decision." }, { status: 400 });
  }

  const app = await prisma.membershipApplication.findUnique({ where: { id } });
  if (!app) {
    return NextResponse.json({ error: "Application not found." }, { status: 404 });
  }

  let linkedUserId = app.userId;
  let issuedMemberNumber: string | null = null;
  let resetUrl: string | null = null;

  if (parsed.data.status === "APPROVED") {
    const existingUser = linkedUserId
      ? await prisma.user.findUnique({ where: { id: linkedUserId } })
      : await prisma.user.findUnique({ where: { email: app.email } });

    const now = new Date();
    const expiresAt = new Date(now);
    expiresAt.setFullYear(expiresAt.getFullYear() + 1);

    if (existingUser) {
      const memberNumber =
        existingUser.memberNumber || (await generateNextMemberNumber());
      issuedMemberNumber = memberNumber;
      const updatedUser = await prisma.user.update({
        where: { id: existingUser.id },
        data: {
          membershipStatus: "ACTIVE",
          membershipTier: app.tier,
          memberNumber,
          companyName: app.companyName ?? existingUser.companyName,
          position: app.position ?? existingUser.position,
          industry: app.industry ?? existingUser.industry,
          phone: app.mobilePhone || existingUser.phone,
          isDirectoryPublic: true,
          joinedAt: existingUser.joinedAt ?? now,
          expiresAt,
        },
      });
      linkedUserId = updatedUser.id;
    } else {
      const memberNumber = await generateNextMemberNumber();
      issuedMemberNumber = memberNumber;
      const tempHash = await hashPassword(crypto.randomBytes(24).toString("hex"));
      const createdUser = await prisma.user.create({
        data: {
          email: app.email,
          passwordHash: tempHash,
          fullName: app.fullName,
          salutation: app.salutation,
          role: "MEMBER",
          membershipTier: app.tier,
          membershipStatus: "ACTIVE",
          memberNumber,
          companyName: app.companyName,
          position: app.position,
          industry: app.industry,
          phone: app.mobilePhone,
          isDirectoryPublic: true,
          joinedAt: now,
          expiresAt,
        },
      });
      linkedUserId = createdUser.id;
      const rawToken = await createPasswordResetToken(createdUser.id, 72);
      const siteUrl = (
        process.env.NEXT_PUBLIC_SITE_URL || "https://qtcci.org.au"
      ).replace(/\/+$/, "");
      resetUrl = `${siteUrl}/reset-password?token=${rawToken}`;
    }
  } else if (linkedUserId) {
    const targetUser = await prisma.user.findUnique({
      where: { id: linkedUserId },
      select: { id: true, role: true, membershipStatus: true },
    });
    if (
      targetUser &&
      targetUser.role !== "ADMIN" &&
      targetUser.membershipStatus === "PENDING"
    ) {
      await prisma.user.update({
        where: { id: linkedUserId },
        data: { membershipStatus: "REJECTED" },
      });
    }
  }

  const updatedApp = await prisma.membershipApplication.update({
    where: { id },
    data: {
      status: parsed.data.status,
      adminNotes: parsed.data.adminNotes ?? null,
      userId: linkedUserId,
    },
  });

  try {
    await sendMembershipDecisionEmail({
      app: updatedApp,
      memberNumber: issuedMemberNumber,
      resetUrl,
    });
  } catch (mailErr) {
    console.error("[QTCCI Admin] Decision email error:", mailErr);
  }

  return NextResponse.json({ application: updatedApp });
}
