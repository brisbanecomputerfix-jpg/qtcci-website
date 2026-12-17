import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getSectionAccessMode, isActiveMember } from "@/lib/accessControl";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  checkRateLimit,
  getClientIp,
  rateLimitResponse,
} from "@/lib/rateLimit";

const guestRsvpSchema = z.object({
  attendeeName: z.string().min(2).max(120),
  attendeeEmail: z.string().email(),
  companyName: z.string().max(160).optional(),
});

const FIFTEEN_MINUTES_MS = 15 * 60 * 1000;

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const [user, sectionMode] = await Promise.all([
    getCurrentUser(),
    getSectionAccessMode("seminars"),
  ]);

  if (sectionMode === "MEMBERS_ONLY" && !isActiveMember(user)) {
    return NextResponse.json(
      { error: "Active QTCCI membership is required to access Seminars & Events." },
      { status: 403 }
    );
  }

  const seminar = await prisma.seminar.findUnique({
    where: { id },
    include: { rsvps: { where: { status: "CONFIRMED" } } },
  });

  if (!seminar) {
    return NextResponse.json({ error: "Seminar not found." }, { status: 404 });
  }

  if (seminar.membersOnly) {
    if (!user) {
      return NextResponse.json(
        { error: "Please sign in as an active QTCCI member to RSVP for this seminar." },
        { status: 401 }
      );
    }
    if (!isActiveMember(user)) {
      return NextResponse.json(
        { error: "Your membership is currently pending Board approval." },
        { status: 403 }
      );
    }
  }

  if (seminar.rsvps.length >= seminar.capacity) {
    return NextResponse.json(
      { error: "This seminar has reached full capacity." },
      { status: 409 }
    );
  }

  let attendeeName = user?.fullName ?? "";
  let attendeeEmail = user?.email ?? "";
  let companyName = user?.companyName ?? null;

  if (!user) {
    const ip = getClientIp(req);
    const ipLimit = checkRateLimit(`rsvp:ip:${ip}`, 15, FIFTEEN_MINUTES_MS);
    if (!ipLimit.allowed) {
      return rateLimitResponse(ipLimit.retryAfterSec);
    }

    const body = await req.json().catch(() => ({}));
    const parsed = guestRsvpSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please provide your name and valid email address to RSVP." },
        { status: 400 }
      );
    }
    attendeeName = parsed.data.attendeeName.trim();
    attendeeEmail = parsed.data.attendeeEmail.trim().toLowerCase();
    companyName = parsed.data.companyName?.trim() || null;

    const existingOwnedRsvp = await prisma.seminarRsvp.findUnique({
      where: {
        seminarId_attendeeEmail: {
          seminarId: seminar.id,
          attendeeEmail,
        },
      },
      select: { userId: true },
    });
    if (existingOwnedRsvp?.userId) {
      return NextResponse.json(
        { error: "Please sign in to manage this member RSVP." },
        { status: 409 }
      );
    }
  }

  const rsvp = await prisma.seminarRsvp.upsert({
    where: {
      seminarId_attendeeEmail: {
        seminarId: seminar.id,
        attendeeEmail,
      },
    },
    update: {
      status: "CONFIRMED",
      attendeeName,
      companyName,
      userId: user?.id ?? null,
    },
    create: {
      seminarId: seminar.id,
      userId: user?.id ?? null,
      attendeeName,
      attendeeEmail,
      companyName,
      status: "CONFIRMED",
    },
  });

  return NextResponse.json({ rsvp }, { status: 201 });
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await prisma.seminarRsvp.updateMany({
    where: { seminarId: id, userId: user.id },
    data: { status: "CANCELLED" },
  });

  return NextResponse.json({ success: true });
}
