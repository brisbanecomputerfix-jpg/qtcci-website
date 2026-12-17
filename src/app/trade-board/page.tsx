import React from "react";
import { MemberGate } from "@/components/MemberGate";
import { TradeBoardClient } from "@/components/TradeBoardClient";

export const dynamic = "force-dynamic";

export default async function TradeBoardPage() {
  return (
    <MemberGate
      sectionKey="trade-board"
      titleEn="Bilateral Trade & Partnership Board"
      titleTr="İkili Ticaret ve Ortaklık Panosu"
      subtitleEn="Explore verified export, import, joint venture, and B2B service mandates between Queensland and Türkiye."
      subtitleTr="Queensland ve Türkiye arasındaki doğrulanmış ihracat, ithalat, ortak girişim ve B2B hizmet ilanlarını inceleyin."
      heroImages={["/images/hero/slider-4.jpg", "/images/hero/slider-6.jpg"]}
    >
      <TradeBoardClient />
    </MemberGate>
  );
}
