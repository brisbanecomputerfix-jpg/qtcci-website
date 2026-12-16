import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.trim().toLowerCase() || "";
  const industry = searchParams.get("industry")?.trim() || "";
  const country = searchParams.get("country")?.trim() || "";
  const tier = searchParams.get("tier")?.trim() || "";
  const member = searchParams.get("member")?.trim() || "";

  const members = await prisma.user.findMany({
    where: {
      membershipStatus: "ACTIVE",
      isDirectoryPublic: true,
      ...(industry ? { industry } : {}),
      ...(country ? { country } : {}),
      ...(tier ? { membershipTier: tier } : {}),
      ...(member ? { memberNumber: member } : {}),
    },
    select: {
      id: true,
      fullName: true,
      memberNumber: true,
      membershipTier: true,
      companyName: true,
      position: true,
      industry: true,
      bio: true,
      city: true,
      country: true,
      tradeFocus: true,
      website: true,
      linkedinUrl: true,
      avatarUrl: true,
      joinedAt: true,
    },
    orderBy: [{ membershipTier: "asc" }, { fullName: "asc" }],
  });

  const filtered = q
    ? members.filter((m) =>
        [
          m.fullName,
          m.companyName,
          m.industry,
          m.tradeFocus,
          m.city,
          m.bio,
          m.memberNumber,
        ]
          .filter(Boolean)
          .some((field) => field!.toLowerCase().includes(q))
      )
    : members;

  return NextResponse.json({ members: filtered });
}
