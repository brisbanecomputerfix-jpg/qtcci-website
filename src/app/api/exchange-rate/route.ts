import { NextResponse } from "next/server";

interface CachedRate {
  audToTry: number;
  tryToAud: number;
  updatedAt: string;
  source: string;
  fetchedAtMs: number;
}

let rateCache: CachedRate | null = null;
const TTL_MS = 15 * 60 * 1000;

export async function GET() {
  const now = Date.now();
  if (rateCache && now - rateCache.fetchedAtMs < TTL_MS) {
    return NextResponse.json(rateCache);
  }

  try {
    const res = await fetch("https://open.er-api.com/v6/latest/AUD", {
      next: { revalidate: 900 },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const audToTry = Number(data?.rates?.TRY);
    if (!audToTry || Number.isNaN(audToTry)) {
      throw new Error("Missing TRY rate");
    }

    rateCache = {
      audToTry: Number(audToTry.toFixed(4)),
      tryToAud: Number((1 / audToTry).toFixed(5)),
      updatedAt: data.time_last_update_utc || new Date().toUTCString(),
      source: "open.er-api.com (Mid-market)",
      fetchedAtMs: now,
    };
    return NextResponse.json(rateCache);
  } catch {
    if (rateCache) {
      return NextResponse.json(rateCache);
    }
    return NextResponse.json({
      audToTry: 22.85,
      tryToAud: 0.04376,
      updatedAt: new Date().toUTCString(),
      source: "Fallback Reference",
      fetchedAtMs: now,
    });
  }
}
