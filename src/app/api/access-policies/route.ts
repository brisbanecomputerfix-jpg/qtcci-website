import { NextResponse } from "next/server";
import { getAllSectionPolicies } from "@/lib/accessControl";

export const dynamic = "force-dynamic";

export async function GET() {
  const policies = await getAllSectionPolicies();
  return NextResponse.json({ policies });
}
