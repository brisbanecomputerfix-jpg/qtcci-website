import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  DEFAULT_SECTION_POLICIES,
  isValidAccessMode,
  isValidSectionKey,
} from "@/lib/accessControl";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const patchPolicySchema = z.object({
  key: z.string(),
  accessMode: z.string(),
});

export async function PATCH(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  }

  try {
    const body = await req.json();
    const parsed = patchPolicySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    const { key, accessMode } = parsed.data;
    if (!isValidSectionKey(key) || !isValidAccessMode(accessMode)) {
      return NextResponse.json(
        { error: "Invalid section key or access mode." },
        { status: 400 }
      );
    }

    if (key === "vault" && accessMode !== "MEMBERS_ONLY") {
      return NextResponse.json(
        { error: "The Members-Only Vault must remain strictly MEMBERS_ONLY." },
        { status: 400 }
      );
    }

    const def = DEFAULT_SECTION_POLICIES.find((p) => p.key === key)!;
    const updated = await prisma.sectionAccessPolicy.upsert({
      where: { key },
      update: { accessMode },
      create: {
        key: def.key,
        labelEn: def.labelEn,
        labelTr: def.labelTr,
        descriptionEn: def.descriptionEn,
        descriptionTr: def.descriptionTr,
        routePath: def.routePath,
        accessMode,
      },
    });

    revalidatePath(def.routePath);
    if (key === "news") {
      revalidatePath("/news/[slug]", "page");
    }

    return NextResponse.json({ policy: updated });
  } catch {
    return NextResponse.json(
      { error: "Failed to update access policy." },
      { status: 500 }
    );
  }
}
