import React from "react";
import { prisma } from "@/lib/prisma";
import { HomeClient } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [seminars, trades, news] = await Promise.all([
    prisma.seminar.findMany({
      orderBy: { startsAt: "asc" },
      take: 3,
      select: {
        id: true,
        titleEn: true,
        titleTr: true,
        category: true,
        summaryEn: true,
        summaryTr: true,
        location: true,
        startsAt: true,
        membersOnly: true,
        imageUrl: true,
      },
    }),
    prisma.tradeOpportunity.findMany({
      where: { status: "OPEN" },
      orderBy: { createdAt: "desc" },
      take: 3,
      select: {
        id: true,
        title: true,
        type: true,
        sector: true,
        corridor: true,
        summary: true,
      },
    }),
    prisma.newsArticle.findMany({
      orderBy: { publishedAt: "desc" },
      take: 3,
      select: {
        id: true,
        slug: true,
        titleEn: true,
        titleTr: true,
        excerptEn: true,
        excerptTr: true,
        category: true,
        imageUrl: true,
        publishedAt: true,
      },
    }),
  ]);

  return (
    <HomeClient
      seminars={seminars.map((s) => ({
        ...s,
        startsAt: s.startsAt.toISOString(),
      }))}
      trades={trades}
      news={news.map((n) => ({
        ...n,
        publishedAt: n.publishedAt.toISOString(),
      }))}
    />
  );
}
