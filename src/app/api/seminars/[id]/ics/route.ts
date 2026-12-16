import { NextRequest, NextResponse } from "next/server";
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
  const { id } = await context.params;
  const seminar = await prisma.seminar.findUnique({ where: { id } });
  if (!seminar) {
    return NextResponse.json({ error: "Seminar not found" }, { status: 404 });
  }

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
      "Content-Disposition": `attachment; filename="${seminar.slug}.ics"`,
    },
  });
}
