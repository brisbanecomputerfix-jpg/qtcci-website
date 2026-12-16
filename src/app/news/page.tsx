import React from "react";
import { prisma } from "@/lib/prisma";
import { NewsListClient } from "@/components/NewsListClient";

export const dynamic = "force-dynamic";

export default async function NewsPage() {
  const articles = await prisma.newsArticle.findMany({
    orderBy: { publishedAt: "desc" },
  });

  return (
    <NewsListClient
      articles={articles.map((a) => ({
        ...a,
        publishedAt: a.publishedAt.toISOString(),
      }))}
    />
  );
}
