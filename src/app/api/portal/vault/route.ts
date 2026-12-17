import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { isActiveMember } from "@/lib/accessControl";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Please sign in first." }, { status: 401 });
  }
  if (!isActiveMember(user)) {
    return NextResponse.json(
      { error: "Active QTCCI membership is required to access the Members-Only Vault." },
      { status: 403 }
    );
  }

  const [resources, advisors, perks, supportRequests] = await Promise.all([
    prisma.vaultResource.findMany({
      orderBy: [{ featured: "desc" }, { publishedAt: "desc" }],
    }),
    prisma.vettedAdvisor.findMany({
      where: { isActive: true },
      orderBy: { createdAt: "asc" },
    }),
    prisma.memberPerk.findMany({
      where: { isActive: true },
      orderBy: { createdAt: "asc" },
    }),
    prisma.chamberSupportRequest.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return NextResponse.json({
    resources,
    advisors,
    perks,
    supportRequests,
  });
}
