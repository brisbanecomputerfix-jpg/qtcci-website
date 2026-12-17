import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const resourceSchema = z.object({
  kind: z.literal("resource"),
  titleEn: z.string().min(4).max(200),
  titleTr: z.string().min(4).max(200),
  category: z.enum(["SEMINAR_SLIDES", "VIDEO_RECORDING", "MARKET_BRIEF", "TEMPLATE"]),
  seminarTrack: z.string().max(100).optional().nullable(),
  speakerName: z.string().max(140).optional().nullable(),
  durationLabel: z.string().max(80).optional().nullable(),
  summaryEn: z.string().min(10).max(2000),
  summaryTr: z.string().min(10).max(2000),
  keyTakeawaysEn: z.string().max(2500).optional().nullable(),
  keyTakeawaysTr: z.string().max(2500).optional().nullable(),
  slidesUrl: z.string().max(400).optional().nullable(),
  recordingUrl: z.string().max(400).optional().nullable(),
  featured: z.boolean().optional(),
});

const advisorSchema = z.object({
  kind: z.literal("advisor"),
  fullName: z.string().min(2).max(120),
  firmName: z.string().min(2).max(160),
  specialty: z.enum([
    "LEGAL_MIGRATION",
    "TAX_ACCOUNTING",
    "CUSTOMS_FREIGHT",
    "GRANT_ADVISORY",
    "TECH_CYBER",
  ]),
  languages: z.string().min(2).max(100).default("English, Turkish"),
  city: z.string().min(2).max(80).default("Brisbane QLD"),
  bioEn: z.string().min(10).max(1500),
  bioTr: z.string().min(10).max(1500),
  memberBenefitEn: z.string().min(5).max(500),
  memberBenefitTr: z.string().min(5).max(500),
  contactEmail: z.string().email(),
  contactPhone: z.string().max(40).optional().nullable(),
  website: z.string().max(240).optional().nullable(),
});

const perkSchema = z.object({
  kind: z.literal("perk"),
  partnerName: z.string().min(2).max(160),
  category: z.enum([
    "LEGAL_TAX",
    "TECH_CLOUD",
    "TRAVEL_LOGISTICS",
    "EVENTS_WORKSPACE",
    "TRANSLATION",
    "DELEGATIONS",
  ]),
  titleEn: z.string().min(4).max(200),
  titleTr: z.string().min(4).max(200),
  discountBadge: z.string().min(2).max(60),
  descriptionEn: z.string().min(10).max(1500),
  descriptionTr: z.string().min(10).max(1500),
  redemptionCode: z.string().min(3).max(60),
  redemptionUrl: z.string().max(300).optional().nullable(),
  validUntil: z.string().max(60).optional().nullable(),
});

const createVaultSchema = z.discriminatedUnion("kind", [
  resourceSchema,
  advisorSchema,
  perkSchema,
]);

const deleteVaultSchema = z.object({
  kind: z.enum(["resource", "advisor", "perk"]),
  id: z.string().min(1),
});

function makeSlug(text: string): string {
  const base = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 50);
  return `${base || "item"}-${Date.now().toString().slice(-5)}`;
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  }

  try {
    const body = await req.json();
    const parsed = createVaultSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please complete all required Vault fields." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    if (d.kind === "resource") {
      const created = await prisma.vaultResource.create({
        data: {
          slug: makeSlug(d.titleEn),
          titleEn: d.titleEn.trim(),
          titleTr: d.titleTr.trim(),
          category: d.category,
          seminarTrack: d.seminarTrack?.trim() || null,
          speakerName: d.speakerName?.trim() || null,
          durationLabel: d.durationLabel?.trim() || null,
          summaryEn: d.summaryEn.trim(),
          summaryTr: d.summaryTr.trim(),
          keyTakeawaysEn: d.keyTakeawaysEn?.trim() || null,
          keyTakeawaysTr: d.keyTakeawaysTr?.trim() || null,
          slidesUrl: d.slidesUrl?.trim() || null,
          recordingUrl: d.recordingUrl?.trim() || null,
          featured: Boolean(d.featured),
        },
      });
      return NextResponse.json({ item: created }, { status: 201 });
    }

    if (d.kind === "advisor") {
      const created = await prisma.vettedAdvisor.create({
        data: {
          slug: makeSlug(d.firmName),
          fullName: d.fullName.trim(),
          firmName: d.firmName.trim(),
          specialty: d.specialty,
          languages: d.languages.trim(),
          city: d.city.trim(),
          bioEn: d.bioEn.trim(),
          bioTr: d.bioTr.trim(),
          memberBenefitEn: d.memberBenefitEn.trim(),
          memberBenefitTr: d.memberBenefitTr.trim(),
          contactEmail: d.contactEmail.trim(),
          contactPhone: d.contactPhone?.trim() || null,
          website: d.website?.trim() || null,
        },
      });
      return NextResponse.json({ item: created }, { status: 201 });
    }

    const created = await prisma.memberPerk.create({
      data: {
        slug: makeSlug(d.titleEn),
        partnerName: d.partnerName.trim(),
        category: d.category,
        titleEn: d.titleEn.trim(),
        titleTr: d.titleTr.trim(),
        discountBadge: d.discountBadge.trim(),
        descriptionEn: d.descriptionEn.trim(),
        descriptionTr: d.descriptionTr.trim(),
        redemptionCode: d.redemptionCode.trim().toUpperCase(),
        redemptionUrl: d.redemptionUrl?.trim() || null,
        validUntil: d.validUntil?.trim() || null,
      },
    });
    return NextResponse.json({ item: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create Vault item." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  }

  try {
    const body = await req.json();
    const parsed = deleteVaultSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid delete request." }, { status: 400 });
    }

    if (parsed.data.kind === "resource") {
      await prisma.vaultResource.delete({ where: { id: parsed.data.id } });
    } else if (parsed.data.kind === "advisor") {
      await prisma.vettedAdvisor.delete({ where: { id: parsed.data.id } });
    } else {
      await prisma.memberPerk.delete({ where: { id: parsed.data.id } });
    }

    return NextResponse.json({ deleted: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete Vault item." },
      { status: 500 }
    );
  }
}
