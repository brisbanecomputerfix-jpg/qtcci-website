import React from "react";
import { prisma } from "@/lib/prisma";
import { NewsListClient } from "@/components/NewsListClient";
import { MemberGate } from "@/components/MemberGate";

export const dynamic = "force-dynamic";

export default async function NewsPage() {
  const articles = await prisma.newsArticle.findMany({
    orderBy: { publishedAt: "desc" },
  });

  return (
    <MemberGate
      sectionKey="news"
      titleEn="QTCCI News & Bilateral Trade Dispatch"
      titleTr="QTCCI Haberler ve İkili Ticaret Bülteni"
      subtitleEn="Official chamber announcements, delegation recaps, and policy updates between Queensland and Türkiye."
      subtitleTr="Queensland ve Türkiye arasındaki resmi Oda duyuruları, heyet özetleri ve ticaret politikası güncellemeleri."
      heroImages={["/images/hero/istanbul-skyline.jpg", "/images/hero/slider-2.jpg"]}
    >
      <NewsListClient
        articles={articles.map((a) => ({
          ...a,
          publishedAt: a.publishedAt.toISOString(),
        }))}
      />
    </MemberGate>
  );
}
