import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { generateNextMemberNumber, getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const updateMemberSchema = z.object({
  membershipStatus: z.enum(["PENDING", "ACTIVE", "EXPIRED", "REJECTED"]).optional(),
  membershipTier: z.enum(["CORPORATE", "INDIVIDUAL", "STUDENT"]).optional(),
  role: z.enum(["MEMBER", "ADMIN"]).optional(),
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
  const parsed = updateMemberSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid member update." }, { status: 400 });
  }

  if (id === admin.id && parsed.data.role === "MEMBER") {
    return NextResponse.json(
      { error: "You cannot remove your own admin role." },
      { status: 400 }
    );
  }

  const existing = await prisma.user.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Member not found." }, { status: 404 });
  }

  let memberNumber = existing.memberNumber;
  let joinedAt = existing.joinedAt;
  let expiresAt = existing.expiresAt;

  if (parsed.data.membershipStatus === "ACTIVE" && !memberNumber) {
    memberNumber = await generateNextMemberNumber();
    joinedAt = new Date();
    expiresAt = new Date();
    expiresAt.setFullYear(expiresAt.getFullYear() + 1);
  }

  const updated = await prisma.user.update({
    where: { id },
    data: {
      ...parsed.data,
      memberNumber,
      joinedAt,
      expiresAt,
    },
    select: {
      id: true,
      email: true,
      fullName: true,
      role: true,
      membershipTier: true,
      membershipStatus: true,
      memberNumber: true,
      companyName: true,
      industry: true,
      city: true,
      country: true,
      joinedAt: true,
      expiresAt: true,
      updatedAt: true,
    },
  });

  return NextResponse.json({ member: updated });
}
