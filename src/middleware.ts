import { NextRequest, NextResponse } from "next/server";

const MUTATING_METHODS = new Set(["POST", "PATCH", "PUT", "DELETE"]);

function getAllowedHosts(req: NextRequest): Set<string> {
  const allowed = new Set<string>();
  const forwardedHost = req.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  const directHost = req.headers.get("host")?.split(",")[0]?.trim();
  if (forwardedHost) allowed.add(forwardedHost.toLowerCase());
  if (directHost) allowed.add(directHost.toLowerCase());

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (siteUrl) {
    try {
      allowed.add(new URL(siteUrl).host.toLowerCase());
    } catch {
      // Ignore malformed env
    }
  }
  return allowed;
}

export function middleware(req: NextRequest) {
  if (!MUTATING_METHODS.has(req.method.toUpperCase())) {
    return NextResponse.next();
  }

  const origin = req.headers.get("origin");
  if (!origin) {
    return NextResponse.next();
  }

  try {
    const originHost = new URL(origin).host.toLowerCase();
    const allowedHosts = getAllowedHosts(req);
    if (!allowedHosts.has(originHost)) {
      return NextResponse.json(
        { error: "Cross-origin request blocked." },
        { status: 403 }
      );
    }
  } catch {
    return NextResponse.json(
      { error: "Cross-origin request blocked." },
      { status: 403 }
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/api/:path*"],
};
