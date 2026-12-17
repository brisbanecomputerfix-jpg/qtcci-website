import { NextResponse } from "next/server";
import { getAllSectionPolicies } from "@/lib/accessControl";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  }

  const [
    applications,
    members,
    inquiries,
    seminars,
    accessPolicies,
    supportRequests,
    vaultResources,
    vettedAdvisors,
    memberPerks,
  ] = await Promise.all([
    prisma.membershipApplication.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.user.findMany({
      orderBy: { createdAt: "desc" },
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
        createdAt: true,
      },
    }),
    prisma.inquiry.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.seminar.findMany({
      orderBy: { startsAt: "asc" },
      include: { _count: { select: { rsvps: true } } },
    }),
    getAllSectionPolicies(),
    prisma.chamberSupportRequest.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            email: true,
            companyName: true,
            memberNumber: true,
          },
        },
      },
    }),
    prisma.vaultResource.findMany({
      orderBy: [{ featured: "desc" }, { publishedAt: "desc" }],
    }),
    prisma.vettedAdvisor.findMany({ orderBy: { createdAt: "asc" } }),
    prisma.memberPerk.findMany({ orderBy: { createdAt: "asc" } }),
  ]);

  const stats = {
    totalMembers: members.length,
    activeMembers: members.filter((m) => m.membershipStatus === "ACTIVE").length,
    pendingApplications: applications.filter((a) => a.status === "PENDING").length,
    openInquiries: inquiries.filter((i) => i.status !== "RESOLVED").length,
    totalSeminars: seminars.length,
    openSupportRequests: supportRequests.filter(
      (s) => s.status !== "ISSUED" && s.status !== "DECLINED"
    ).length,
  };

  return NextResponse.json({
    stats,
    applications,
    members,
    inquiries,
    seminars,
    accessPolicies,
    supportRequests,
    vaultResources,
    vettedAdvisors,
    memberPerks,
  });
}
