import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { safeHttpUrl } from "@/lib/validation";

const profileSchema = z.object({
  fullName: z.string().min(2).max(120).optional(),
  companyName: z.string().max(160).nullable().optional(),
  position: z.string().max(120).nullable().optional(),
  industry: z.string().max(120).nullable().optional(),
  bio: z.string().max(1000).nullable().optional(),
  city: z.string().max(80).nullable().optional(),
  country: z.string().max(80).nullable().optional(),
  tradeFocus: z.string().max(200).nullable().optional(),
  phone: z.string().max(40).nullable().optional(),
  website: safeHttpUrl(240).optional(),
  linkedinUrl: safeHttpUrl(240).optional(),
  isDirectoryPublic: z.boolean().optional(),
});

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [rsvps, tradePosts] = await Promise.all([
    prisma.seminarRsvp.findMany({
      where: { userId: user.id, status: "CONFIRMED" },
      include: { seminar: true },
      orderBy: { seminar: { startsAt: "asc" } },
    }),
    prisma.tradeOpportunity.findMany({
      where: { authorId: user.id },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return NextResponse.json({ user, rsvps, tradePosts });
}

export async function PATCH(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = profileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid profile fields provided." },
        { status: 400 }
      );
    }

    const updated = await prisma.user.update({
      where: { id: user.id },
      data: parsed.data,
      select: {
        id: true,
        email: true,
        fullName: true,
        salutation: true,
        role: true,
        membershipTier: true,
        membershipStatus: true,
        memberNumber: true,
        companyName: true,
        position: true,
        industry: true,
        bio: true,
        city: true,
        country: true,
        tradeFocus: true,
        phone: true,
        website: true,
        linkedinUrl: true,
        avatarUrl: true,
        isDirectoryPublic: true,
        joinedAt: true,
        expiresAt: true,
      },
    });

    return NextResponse.json({ user: updated });
  } catch {
    return NextResponse.json(
      { error: "Failed to update profile." },
      { status: 500 }
    );
  }
}
