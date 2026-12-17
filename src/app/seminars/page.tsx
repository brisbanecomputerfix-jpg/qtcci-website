import React from "react";
import { getCurrentUser } from "@/lib/auth";
import { getSectionAccessMode, isActiveMember } from "@/lib/accessControl";
import { MemberGate } from "@/components/MemberGate";
import { SeminarsClient } from "@/components/SeminarsClient";

export const dynamic = "force-dynamic";

export default async function SeminarsPage() {
  const [user, accessMode] = await Promise.all([
    getCurrentUser(),
    getSectionAccessMode("seminars"),
  ]);

  return (
    <MemberGate
      sectionKey="seminars"
      titleEn="QTCCI Executive Seminars & Events"
      titleTr="QTCCI Yönetici Seminerleri ve Etkinlikler"
      subtitleEn="Explore executive workshops, trade briefings, and chamber networking events across Queensland and online."
      subtitleTr="Queensland genelinde ve çevrimiçi düzenlenen yönetici seminerlerini, ticaret brifinglerini ve oda etkinliklerini keşfedin."
      heroImages={["/images/hero/slider-4.jpg", "/images/pillars/inform.jpg"]}
    >
      <SeminarsClient
        accessMode={accessMode}
        isMember={isActiveMember(user)}
      />
    </MemberGate>
  );
}
