import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://qtcci.org.au";
  const staticPaths = [
    "",
    "/about",
    "/services",
    "/seminars",
    "/membership",
    "/directory",
    "/trade-hub",
    "/trade-board",
    "/news",
    "/contact",
  ];

  const articles = await prisma.newsArticle
    .findMany({ select: { slug: true, publishedAt: true } })
    .catch(() => []);

  return [
    ...staticPaths.map((path) => ({
      url: `${baseUrl}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1.0 : 0.8,
    })),
    ...articles.map((a) => ({
      url: `${baseUrl}/news/${a.slug}`,
      lastModified: a.publishedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
