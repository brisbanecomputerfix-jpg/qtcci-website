import { NextRequest, NextResponse } from "next/server";
import { getSectionAccessMode, isActiveMember } from "@/lib/accessControl";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

function toIcsUtc(date: Date): string {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function escapeIcs(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const [user, sectionMode] = await Promise.all([
    getCurrentUser(),
    getSectionAccessMode("seminars"),
  ]);

  if (sectionMode === "MEMBERS_ONLY" && !isActiveMember(user)) {
    return NextResponse.json(
      { error: "Active QTCCI membership is required to download this calendar invite." },
      { status: 403 }
    );
  }

  const { id } = await context.params;
  const seminar = await prisma.seminar.findUnique({ where: { id } });
  if (!seminar) {
    return NextResponse.json({ error: "Seminar not found" }, { status: 404 });
  }

  const safeFilename =
    seminar.slug.replace(/[^a-zA-Z0-9_-]/g, "") || "seminar";

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//QTCCI//Queensland Turkish Chamber of Commerce//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${seminar.id}@qtcci.org.au`,
    `DTSTAMP:${toIcsUtc(new Date())}`,
    `DTSTART:${toIcsUtc(seminar.startsAt)}`,
    `DTEND:${toIcsUtc(seminar.endsAt)}`,
    `SUMMARY:${escapeIcs(seminar.titleEn)}`,
    `DESCRIPTION:${escapeIcs(`${seminar.summaryEn}\nSpeaker: ${seminar.speakerName} (${seminar.speakerRole})`)}`,
    `LOCATION:${escapeIcs(seminar.location)}`,
    `ORGANIZER;CN=QTCCI:mailto:secretary@qtcci.org.au`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  return new NextResponse(ics, {
    status: 200,
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="${safeFilename}.ics"`,
    },
  });
}
