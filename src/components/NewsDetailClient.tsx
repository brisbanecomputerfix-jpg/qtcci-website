"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Calendar } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { TeaserUpgradeBanner } from "./MemberGateLockView";

interface ArticleDetail {
  slug?: string;
  titleEn: string;
  titleTr: string;
  contentEn: string;
  contentTr: string;
  category: string;
  imageUrl: string | null;
  publishedAt: string;
}

export function NewsDetailClient({
  article,
  isTeaserLocked = false,
}: {
  article: ArticleDetail;
  isTeaserLocked?: boolean;
}) {
  const { lang, t } = useLanguage();
  const title = lang === "tr" ? article.titleTr : article.titleEn;
  const content = lang === "tr" ? article.contentTr : article.contentEn;

  return (
    <article className="py-12 sm:py-16 bg-[#FAF9F6]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Link
          href="/news"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-[#C8102E]"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.news.backToNews}
        </Link>

        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          {article.imageUrl && (
            <div className="h-72 sm:h-96 bg-slate-100">
              <img
                src={article.imageUrl}
                alt={title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
              <span className="px-2.5 py-1 rounded-full bg-[#F3E8CE] text-[#0B1F3A] font-semibold">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {new Date(article.publishedAt).toLocaleDateString("en-AU", {
                  dateStyle: "long",
                })}
              </span>
            </div>

            <h1 className="mt-4 font-serif-display text-3xl sm:text-4xl font-bold text-[#0B1F3A] leading-tight">
              {title}
            </h1>

            <div className="mt-6 space-y-4 text-slate-700 leading-relaxed text-base">
              {content.split("\n\n").map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {isTeaserLocked && (
              <div className="mt-8 pt-6 border-t border-slate-200">
                <TeaserUpgradeBanner
                  routePath={article.slug ? `/news/${article.slug}` : "/news"}
                  titleEn="Read the Full Trade Dispatch as a QTCCI Member"
                  titleTr="Tam Bülten İçeriğini Okumak İçin QTCCI Üye Girişi Yapın"
                  descriptionEn="You are reading the public opening summary. Sign in with an active QTCCI membership to read full briefings, delegation notes, and chamber analysis."
                  descriptionTr="Kamuya açık giriş özetini görüntülüyorsunuz. Tam brifingleri, heyet notlarını ve oda analizlerini okumak için aktif üyeliğinizle giriş yapın."
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
