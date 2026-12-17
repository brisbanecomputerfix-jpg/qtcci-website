import React from "react";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { getSectionAccessMode, isActiveMember } from "@/lib/accessControl";
import { NewsDetailClient } from "@/components/NewsDetailClient";
import { MemberGate } from "@/components/MemberGate";

export const dynamic = "force-dynamic";

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [article, user, accessMode] = await Promise.all([
    prisma.newsArticle.findUnique({ where: { slug } }),
    getCurrentUser(),
    getSectionAccessMode("news"),
  ]);

  if (!article) {
    notFound();
  }

  const isTeaserLocked = accessMode === "TEASER" && !isActiveMember(user);
  const contentEn = isTeaserLocked
    ? article.contentEn.split("\n\n")[0] || article.excerptEn
    : article.contentEn;
  const contentTr = isTeaserLocked
    ? article.contentTr.split("\n\n")[0] || article.excerptTr
    : article.contentTr;

  return (
    <MemberGate
      sectionKey="news"
      titleEn={article.titleEn}
      titleTr={article.titleTr}
      subtitleEn={article.excerptEn}
      subtitleTr={article.excerptTr}
      heroImages={[
        article.imageUrl || "/images/hero/istanbul-skyline.jpg",
        "/images/hero/slider-2.jpg",
      ]}
    >
      <NewsDetailClient
        article={{
          slug: article.slug,
          titleEn: article.titleEn,
          titleTr: article.titleTr,
          contentEn,
          contentTr,
          category: article.category,
          imageUrl: article.imageUrl,
          publishedAt: article.publishedAt.toISOString(),
        }}
        isTeaserLocked={isTeaserLocked}
      />
    </MemberGate>
  );
}
