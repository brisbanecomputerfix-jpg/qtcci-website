import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  generateNextMemberNumber,
  getCurrentUser,
  hashPassword,
} from "@/lib/auth";
import { prisma } from "@/lib/prisma";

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
      const tempHash = await hashPassword("QtcciWelcome2026!");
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
    }
  } else if (linkedUserId) {
    await prisma.user.update({
      where: { id: linkedUserId },
      data: { membershipStatus: "REJECTED" },
    });
  }

  const updatedApp = await prisma.membershipApplication.update({
    where: { id },
    data: {
      status: parsed.data.status,
      adminNotes: parsed.data.adminNotes ?? null,
      userId: linkedUserId,
    },
  });

  return NextResponse.json({ application: updatedApp });
}
