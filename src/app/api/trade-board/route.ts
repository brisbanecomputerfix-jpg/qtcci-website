import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { getSectionAccessMode, isActiveMember } from "@/lib/accessControl";
import { prisma } from "@/lib/prisma";

const createTradeSchema = z.object({
  title: z.string().min(5).max(160),
  type: z.enum([
    "EXPORT_TO_TR",
    "IMPORT_FROM_TR",
    "JOINT_VENTURE",
    "INVESTMENT",
    "SERVICE_OFFER",
  ]),
  sector: z.string().min(2).max(100),
  corridor: z.string().min(2).max(80).default("QLD ⇄ Türkiye"),
  summary: z.string().min(10).max(400),
  details: z.string().min(10).max(2500),
  contactEmail: z.string().email().optional(),
});

export async function GET(req: NextRequest) {
  const [user, accessMode] = await Promise.all([
    getCurrentUser(),
    getSectionAccessMode("trade-board"),
  ]);
  const activeMember = isActiveMember(user);

  if (accessMode === "MEMBERS_ONLY" && !activeMember) {
    return NextResponse.json(
      {
        error: "Active QTCCI membership is required to access the Trade Board.",
        locked: true,
        accessMode,
      },
      { status: 403 }
    );
  }

  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type")?.trim() || "";
  const sector = searchParams.get("sector")?.trim() || "";
  const q = searchParams.get("q")?.trim().toLowerCase() || "";

  const rows = await prisma.tradeOpportunity.findMany({
    where: {
      status: "OPEN",
      ...(type ? { type } : {}),
      ...(sector ? { sector } : {}),
    },
    include: {
      author: {
        select: {
          id: true,
          fullName: true,
          companyName: true,
          city: true,
          country: true,
          memberNumber: true,
          membershipTier: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  const filtered = q
    ? rows.filter((r) =>
        [r.title, r.summary, r.sector, r.author.companyName, r.author.fullName]
          .filter(Boolean)
          .some((val) => val!.toLowerCase().includes(q))
      )
    : rows;

  const opportunities = filtered.map((item) => ({
    ...item,
    contactEmail: activeMember ? item.contactEmail : null,
  }));

  return NextResponse.json({ opportunities, canViewContact: activeMember });
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Please sign in first." }, { status: 401 });
  }
  if (!isActiveMember(user)) {
    return NextResponse.json(
      { error: "Only Active QTCCI members can post trade opportunities." },
      { status: 403 }
    );
  }

  try {
    const body = await req.json();
    const parsed = createTradeSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    const created = await prisma.tradeOpportunity.create({
      data: {
        authorId: user.id,
        title: parsed.data.title.trim(),
        type: parsed.data.type,
        sector: parsed.data.sector.trim(),
        corridor: parsed.data.corridor.trim(),
        summary: parsed.data.summary.trim(),
        details: parsed.data.details.trim(),
        contactEmail: parsed.data.contactEmail?.trim() || user.email,
        status: "OPEN",
      },
    });

    return NextResponse.json({ opportunity: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to publish trade opportunity." },
      { status: 500 }
    );
  }
}
