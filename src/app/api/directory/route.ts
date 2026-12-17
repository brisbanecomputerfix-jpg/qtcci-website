import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getSectionAccessMode, isActiveMember } from "@/lib/accessControl";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const [user, accessMode] = await Promise.all([
    getCurrentUser(),
    getSectionAccessMode("directory"),
  ]);
  const activeMember = isActiveMember(user);

  if (accessMode === "MEMBERS_ONLY" && !activeMember) {
    return NextResponse.json(
      {
        error: "Active QTCCI membership is required to view the Member Directory.",
        locked: true,
        accessMode,
      },
      { status: 403 }
    );
  }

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

  if (accessMode === "TEASER" && !activeMember) {
    return NextResponse.json({
      members: filtered.slice(0, 3).map((m) => ({
        ...m,
        website: null,
        linkedinUrl: null,
      })),
      teaser: true,
      totalCount: filtered.length,
    });
  }

  return NextResponse.json({ members: filtered, teaser: false, totalCount: filtered.length });
}
