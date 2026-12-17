"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Newspaper } from "lucide-react";
import { PageHero } from "./PageHero";
import { useLanguage } from "./LanguageProvider";

interface ArticleCard {
  id: string;
  slug: string;
  titleEn: string;
  titleTr: string;
  excerptEn: string;
  excerptTr: string;
  category: string;
  imageUrl: string | null;
  publishedAt: string;
}

export function NewsListClient({ articles }: { articles: ArticleCard[] }) {
  const { lang, t } = useLanguage();

  return (
    <div>
      <PageHero
        eyebrow={t.news.eyebrow}
        title={t.news.title}
        subtitle={t.news.subtitle}
        backgroundImages={[
          "/images/hero/brisbane-skyline.webp",
          "/images/hero/slider-3.jpg",
        ]}
      />

      <section className="py-16 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {articles.map((art) => (
            <article
              key={art.id}
              className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                {art.imageUrl && (
                  <div className="h-56 overflow-hidden bg-slate-100">
                    <img
                      src={art.imageUrl}
                      alt={lang === "tr" ? art.titleTr : art.titleEn}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#C8102E]">
                      <Newspaper className="w-3.5 h-3.5" />
                      {art.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(art.publishedAt).toLocaleDateString("en-AU", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  <h2 className="mt-3 font-serif-display text-2xl font-bold text-[#0B1F3A] leading-snug">
                    {lang === "tr" ? art.titleTr : art.titleEn}
                  </h2>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {lang === "tr" ? art.excerptTr : art.excerptEn}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6">
                <Link
                  href={`/news/${art.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-[#C8102E]"
                >
                  {t.news.readMore}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
