import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { getSectionAccessMode, isActiveMember } from "@/lib/accessControl";
import { prisma } from "@/lib/prisma";

const createSeminarSchema = z.object({
  titleEn: z.string().min(4).max(200),
  titleTr: z.string().min(4).max(200),
  category: z.string().min(2).max(80),
  summaryEn: z.string().min(10).max(500),
  summaryTr: z.string().min(10).max(500),
  descriptionEn: z.string().min(10).max(3000),
  descriptionTr: z.string().min(10).max(3000),
  speakerName: z.string().min(2).max(160),
  speakerRole: z.string().min(2).max(160),
  location: z.string().min(2).max(200),
  isOnline: z.boolean().default(false),
  startsAt: z.string(),
  endsAt: z.string(),
  capacity: z.number().int().min(5).max(1000).default(60),
  membersOnly: z.boolean().default(true),
  priceAud: z.number().int().min(0).default(0),
});

export async function GET() {
  const [user, accessMode] = await Promise.all([
    getCurrentUser(),
    getSectionAccessMode("seminars"),
  ]);
  const activeMember = isActiveMember(user);

  if (accessMode === "MEMBERS_ONLY" && !activeMember) {
    return NextResponse.json(
      {
        error: "Active QTCCI membership is required to view Seminars & Events.",
        locked: true,
        accessMode,
      },
      { status: 403 }
    );
  }

  const seminars = await prisma.seminar.findMany({
    orderBy: { startsAt: "asc" },
    include: {
      rsvps: {
        where: { status: "CONFIRMED" },
        select: { id: true, userId: true, attendeeEmail: true },
      },
    },
  });

  const result = seminars.map((s) => ({
    ...s,
    confirmedCount: s.rsvps.length,
    userRsvp: user
      ? s.rsvps.some((r) => r.userId === user.id || r.attendeeEmail === user.email)
      : false,
    rsvps: undefined,
  }));

  return NextResponse.json({ seminars: result });
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  }

  try {
    const body = await req.json();
    const parsed = createSeminarSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid seminar details." },
        { status: 400 }
      );
    }

    const slugBase = parsed.data.titleEn
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
      .slice(0, 60);
    const slug = `${slugBase}-${Date.now().toString().slice(-4)}`;

    const seminar = await prisma.seminar.create({
      data: {
        slug,
        titleEn: parsed.data.titleEn,
        titleTr: parsed.data.titleTr,
        category: parsed.data.category,
        summaryEn: parsed.data.summaryEn,
        summaryTr: parsed.data.summaryTr,
        descriptionEn: parsed.data.descriptionEn,
        descriptionTr: parsed.data.descriptionTr,
        speakerName: parsed.data.speakerName,
        speakerRole: parsed.data.speakerRole,
        location: parsed.data.location,
        isOnline: parsed.data.isOnline,
        startsAt: new Date(parsed.data.startsAt),
        endsAt: new Date(parsed.data.endsAt),
        capacity: parsed.data.capacity,
        membersOnly: parsed.data.membersOnly,
        priceAud: parsed.data.priceAud,
        imageUrl: "/images/seminars/seminar-1.jpg",
      },
    });

    return NextResponse.json({ seminar }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create seminar." },
      { status: 500 }
    );
  }
}
