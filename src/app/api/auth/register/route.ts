import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { hashPassword, setSessionCookie } from "@/lib/auth";
import {
  checkRateLimit,
  getClientIp,
  rateLimitResponse,
} from "@/lib/rateLimit";

const registerSchema = z.object({
  fullName: z.string().min(2).max(120),
  email: z.string().email(),
  password: z.string().min(8).max(100),
  membershipTier: z.enum(["CORPORATE", "INDIVIDUAL", "STUDENT"]).default("INDIVIDUAL"),
  companyName: z.string().max(160).optional(),
  industry: z.string().max(120).optional(),
  phone: z.string().max(40).optional(),
  city: z.string().max(80).optional(),
  country: z.string().max(80).optional(),
});

const ONE_HOUR_MS = 60 * 60 * 1000;

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const ipLimit = checkRateLimit(`register:ip:${ip}`, 5, ONE_HOUR_MS);
  if (!ipLimit.allowed) {
    return rateLimitResponse(ipLimit.retryAfterSec);
  }

  try {
    const body = await req.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check all required registration fields (min 8-character password)." },
        { status: 400 }
      );
    }

    const email = parsed.data.email.trim().toLowerCase();
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(parsed.data.password);
    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        fullName: parsed.data.fullName.trim(),
        role: "MEMBER",
        membershipTier: parsed.data.membershipTier,
        membershipStatus: "PENDING",
        companyName: parsed.data.companyName?.trim() || null,
        industry: parsed.data.industry?.trim() || null,
        phone: parsed.data.phone?.trim() || null,
        city: parsed.data.city?.trim() || "Brisbane",
        country: parsed.data.country?.trim() || "Australia",
        isDirectoryPublic: false,
      },
    });

    await setSessionCookie({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    return NextResponse.json(
      {
        user: {
          id: user.id,
          email: user.email,
          fullName: user.fullName,
          role: user.role,
          membershipTier: user.membershipTier,
          membershipStatus: user.membershipStatus,
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Registration failed." }, { status: 500 });
  }
}
