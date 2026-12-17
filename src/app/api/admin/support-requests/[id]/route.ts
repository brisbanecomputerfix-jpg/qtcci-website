import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { sendSupportRequestDecisionEmail } from "@/lib/mailer";
import { prisma } from "@/lib/prisma";

const updateSupportSchema = z.object({
  status: z.enum(["SUBMITTED", "IN_REVIEW", "ISSUED", "DECLINED"]),
  adminResponse: z.string().max(2500).nullable().optional(),
});

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  }

  try {
    const { id } = await params;
    const body = await req.json();
    const parsed = updateSupportSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid status or note." }, { status: 400 });
    }

    const updated = await prisma.chamberSupportRequest.update({
      where: { id },
      data: {
        status: parsed.data.status,
        ...(parsed.data.adminResponse !== undefined
          ? { adminResponse: parsed.data.adminResponse?.trim() || null }
          : {}),
      },
      include: {
        user: {
          select: {
            email: true,
            fullName: true,
          },
        },
      },
    });

    if (parsed.data.status === "ISSUED" || parsed.data.status === "DECLINED") {
      await sendSupportRequestDecisionEmail({
        memberEmail: updated.user.email,
        memberName: updated.user.fullName,
        referenceCode: updated.referenceCode,
        subject: updated.subject,
        status: updated.status,
        adminResponse: updated.adminResponse,
      });
    }

    return NextResponse.json({ supportRequest: updated });
  } catch {
    return NextResponse.json(
      { error: "Failed to update support request." },
      { status: 500 }
    );
  }
}
