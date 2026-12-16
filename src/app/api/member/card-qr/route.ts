import { NextResponse } from "next/server";
import QRCode from "qrcode";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://qtcci.org.au";
  const verifyUrl = user.memberNumber
    ? `${baseUrl}/directory?member=${encodeURIComponent(user.memberNumber)}`
    : `${baseUrl}/portal`;

  const dataUrl = await QRCode.toDataURL(verifyUrl, {
    width: 240,
    margin: 1,
    color: {
      dark: "#0B1F3A",
      light: "#FFFFFF",
    },
  });

  return NextResponse.json({
    dataUrl,
    verifyUrl,
    memberNumber: user.memberNumber,
  });
}
