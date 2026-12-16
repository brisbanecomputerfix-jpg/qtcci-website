import React from "react";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { NewsDetailClient } from "@/components/NewsDetailClient";

export const dynamic = "force-dynamic";

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await prisma.newsArticle.findUnique({ where: { slug } });
  if (!article) {
    notFound();
  }

  return (
    <NewsDetailClient
      article={{
        titleEn: article.titleEn,
        titleTr: article.titleTr,
        contentEn: article.contentEn,
        contentTr: article.contentTr,
        category: article.category,
        imageUrl: article.imageUrl,
        publishedAt: article.publishedAt.toISOString(),
      }}
    />
  );
}
