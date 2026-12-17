import React from "react";
import { getCurrentUser } from "@/lib/auth";
import { getSectionAccessMode, isActiveMember } from "@/lib/accessControl";
import { MemberGate } from "@/components/MemberGate";
import { DirectoryClient } from "@/components/DirectoryClient";

export const dynamic = "force-dynamic";

export default async function DirectoryPage() {
  const [user, accessMode] = await Promise.all([
    getCurrentUser(),
    getSectionAccessMode("directory"),
  ]);

  return (
    <MemberGate
      sectionKey="directory"
      titleEn="QTCCI Verified Member Directory"
      titleTr="QTCCI Doğrulanmış Üye Rehberi"
      subtitleEn="Connect with active Australian and Turkish enterprises operating across Queensland and Türkiye."
      subtitleTr="Queensland ve Türkiye genelinde faaliyet gösteren aktif Avustralyalı ve Türk işletmelerle bağlantı kurun."
      heroImages={["/images/hero/istanbul-skyline.jpg", "/images/hero/slider-5.jpg"]}
    >
      <DirectoryClient
        accessMode={accessMode}
        isMember={isActiveMember(user)}
      />
    </MemberGate>
  );
}
