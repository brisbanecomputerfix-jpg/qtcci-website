import React from "react";
import { getCurrentUser } from "@/lib/auth";
import { getSectionAccessMode, isActiveMember } from "@/lib/accessControl";
import { MemberGate } from "@/components/MemberGate";
import { TradeHubClient } from "@/components/TradeHubClient";

export const dynamic = "force-dynamic";

export default async function TradeHubPage() {
  const [user, accessMode] = await Promise.all([
    getCurrentUser(),
    getSectionAccessMode("trade-hub"),
  ]);

  return (
    <MemberGate
      sectionKey="trade-hub"
      titleEn="Queensland ↔ Türkiye Trade & Opportunity Hub"
      titleTr="Queensland ↔ Türkiye Ticaret ve Fırsat Merkezi"
      subtitleEn="Brisbane 2032 procurement, Australian–Turkish import/export checklists, and curated QLD & TIQ grants."
      subtitleTr="Brisbane 2032 ihaleleri, Avustralya–Türkiye ithalat/ihracat kontrol listeleri ve güncel QLD & TIQ hibeleri."
      heroImages={[
        "/images/hero/brisbane-skyline.webp",
        "/images/hero/istanbul-skyline.jpg",
        "/images/hero/slider-3.jpg",
      ]}
    >
      <TradeHubClient
        accessMode={accessMode}
        isMember={isActiveMember(user)}
      />
    </MemberGate>
  );
}
