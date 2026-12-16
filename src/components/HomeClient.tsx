"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  Calendar,
  Check,
  ClipboardCheck,
  Globe2,
  Handshake,
  Newspaper,
  Trophy,
  Users,
} from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { BilateralPulseWidget } from "./BilateralPulseWidget";
import { BOARD_MEMBERS, MEMBERSHIP_TIERS, PILLARS } from "@/data/siteContent";

interface HomeSeminarPreview {
  id: string;
  titleEn: string;
  titleTr: string;
  category: string;
  summaryEn: string;
  summaryTr: string;
  location: string;
  startsAt: string;
  membersOnly: boolean;
}

interface HomeTradePreview {
  id: string;
  title: string;
  type: string;
  sector: string;
  corridor: string;
  summary: string;
}

interface HomeNewsPreview {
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

export function HomeClient({
  seminars,
  trades,
  news,
}: {
  seminars: HomeSeminarPreview[];
  trades: HomeTradePreview[];
  news: HomeNewsPreview[];
}) {
  const { lang, t } = useLanguage();

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#0B1F3A] text-white">
        <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-2 opacity-25 pointer-events-none">
          <img
            src="/images/hero/brisbane-skyline.webp"
            alt="Brisbane Skyline"
            className="w-full h-full object-cover"
          />
          <img
            src="/images/hero/istanbul-skyline.jpg"
            alt="Istanbul Skyline"
            className="hidden md:block w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A] via-[#0B1F3A]/90 to-[#0B1F3A]/75" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#C89B3C]/40 text-xs font-semibold uppercase tracking-widest text-[#F3E8CE]">
              <span className="h-2 w-2 rounded-full bg-[#C8102E]" />
              {t.hero.eyebrow}
            </div>

            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-white">
              {t.hero.title}
            </h1>

            <div className="w-24 h-1 bg-gradient-to-r from-[#C8102E] via-[#C89B3C] to-transparent rounded-full" />

            <p className="text-lg text-slate-200 max-w-2xl leading-relaxed">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/membership#apply"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C8102E] hover:bg-[#9E0B23] text-white font-semibold text-sm shadow-lg transition"
              >
                {t.hero.ctaJoin}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/directory"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm transition"
              >
                <Users className="w-4 h-4 text-[#C89B3C]" />
                {t.hero.ctaDirectory}
              </Link>
              <Link
                href="/seminars"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-amber-200 hover:text-white font-semibold text-sm transition"
              >
                {t.hero.ctaSeminars} →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <BilateralPulseWidget />
          </div>
        </div>
      </section>

      {/* MISSION + METRICS */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#C8102E]">
              {t.mission.eyebrow}
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#0B1F3A]">
              {t.mission.title}
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              {t.mission.body}
            </p>
            <div className="pt-2">
              <Link
                href="/membership"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#132B4C] transition"
              >
                {t.nav.joinUs}
                <ArrowRight className="w-4 h-4 text-[#C89B3C]" />
              </Link>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { value: String(BOARD_MEMBERS.length), label: t.mission.stat1Label },
              { value: "4", label: t.mission.stat2Label },
              { value: "3", label: t.mission.stat3Label },
              { value: "QLD ⇄ TR", label: t.mission.stat4Label },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-[#FAF9F6] border border-slate-200 p-5 text-center"
              >
                <div className="font-serif-display text-3xl font-bold text-[#0B1F3A]">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-medium text-slate-600">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 EDITORIAL PILLARS: INFORM, GUIDE, CONNECT, ENHANCE */}
      <section className="py-20 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {PILLARS.map((pillar, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <div
                key={pillar.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-0 rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm"
              >
                <div
                  className={`lg:col-span-6 relative min-h-[260px] ${
                    reverse ? "lg:order-2" : ""
                  }`}
                >
                  <img
                    src={pillar.imageUrl}
                    alt={lang === "tr" ? pillar.titleTr : pillar.titleEn}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/50 to-transparent" />
                </div>
                <div
                  className={`lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center ${
                    reverse ? "lg:order-1" : ""
                  }`}
                >
                  <span className="text-xs font-bold uppercase tracking-widest text-[#C89B3C]">
                    {lang === "tr" ? pillar.badgeTr : pillar.badgeEn}
                  </span>
                  <h3 className="mt-2 font-serif-display text-3xl font-bold text-[#0B1F3A]">
                    {lang === "tr" ? pillar.titleTr : pillar.titleEn}
                  </h3>
                  <p className="mt-4 text-slate-600 leading-relaxed">
                    {lang === "tr" ? pillar.bodyTr : pillar.bodyEn}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* UPCOMING SEMINARS PREVIEW */}
      <section className="py-20 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#C8102E]">
                {t.seminars.eyebrow}
              </p>
              <h2 className="mt-1 font-serif-display text-3xl sm:text-4xl font-bold text-[#0B1F3A]">
                {t.seminars.upcomingTitle}
              </h2>
            </div>
            <Link
              href="/seminars"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-[#C8102E]"
            >
              {lang === "tr" ? "Tüm Seminerler" : "View All Seminars"}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {seminars.map((sem) => (
              <div
                key={sem.id}
                className="rounded-2xl border border-slate-200 bg-[#FAF9F6] p-6 flex flex-col justify-between hover:shadow-md transition"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#0B1F3A] text-white">
                      {sem.category}
                    </span>
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                        sem.membersOnly
                          ? "bg-[#F3E8CE] text-[#0B1F3A]"
                          : "bg-emerald-100 text-emerald-800"
                      }`}
                    >
                      {sem.membersOnly ? t.seminars.membersOnlyTag : t.seminars.openTag}
                    </span>
                  </div>
                  <h3 className="font-serif-display text-xl font-bold text-[#0B1F3A] leading-snug">
                    {lang === "tr" ? sem.titleTr : sem.titleEn}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 line-clamp-3">
                    {lang === "tr" ? sem.summaryTr : sem.summaryEn}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                    <Calendar className="w-3.5 h-3.5 text-[#C8102E]" />
                    {new Date(sem.startsAt).toLocaleDateString("en-AU", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                  <Link
                    href="/seminars"
                    className="font-semibold text-[#C8102E] hover:underline"
                  >
                    {lang === "tr" ? "Detay & Kayıt →" : "Details & RSVP →"}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRADE BOARD + NEWSROOM BENTO */}
      <section className="py-20 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Trade Board Column */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#C8102E]">
                  {t.tradeBoard.eyebrow}
                </p>
                <h2 className="mt-1 font-serif-display text-3xl font-bold text-[#0B1F3A]">
                  {t.tradeBoard.title}
                </h2>
              </div>
              <Link
                href="/trade-board"
                className="text-sm font-semibold text-[#0B1F3A] hover:text-[#C8102E]"
              >
                {lang === "tr" ? "Panoya Git →" : "Explore Board →"}
              </Link>
            </div>

            <div className="space-y-4">
              {trades.map((trd) => (
                <Link
                  key={trd.id}
                  href="/trade-board"
                  className="block rounded-2xl bg-white border border-slate-200 p-5 hover:border-[#C89B3C] transition shadow-xs"
                >
                  <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                    <span className="inline-flex items-center gap-1 font-semibold text-[#0B1F3A]">
                      <Handshake className="w-3.5 h-3.5 text-[#C89B3C]" />
                      {trd.sector}
                    </span>
                    <span className="font-mono-data text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                      {trd.corridor}
                    </span>
                  </div>
                  <h3 className="font-semibold text-[#0B1F3A] text-base">
                    {trd.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 line-clamp-2">
                    {trd.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Newsroom Column */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#C8102E]">
                  {t.news.eyebrow}
                </p>
                <h2 className="mt-1 font-serif-display text-3xl font-bold text-[#0B1F3A]">
                  {t.news.title}
                </h2>
              </div>
              <Link
                href="/news"
                className="text-sm font-semibold text-[#0B1F3A] hover:text-[#C8102E]"
              >
                {lang === "tr" ? "Tüm Haberler →" : "All Articles →"}
              </Link>
            </div>

            <div className="space-y-4">
              {news.map((art) => (
                <Link
                  key={art.id}
                  href={`/news/${art.slug}`}
                  className="flex gap-4 rounded-2xl bg-white border border-slate-200 p-4 hover:border-[#0B1F3A] transition shadow-xs"
                >
                  {art.imageUrl && (
                    <img
                      src={art.imageUrl}
                      alt={lang === "tr" ? art.titleTr : art.titleEn}
                      className="w-24 h-24 rounded-xl object-cover shrink-0"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[11px] font-semibold text-[#C8102E]">
                      <Newspaper className="w-3.5 h-3.5" />
                      {art.category}
                    </div>
                    <h3 className="mt-1 font-serif-display text-lg font-bold text-[#0B1F3A] leading-snug">
                      {lang === "tr" ? art.titleTr : art.titleEn}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                      {lang === "tr" ? art.excerptTr : art.excerptEn}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* QUEENSLAND <-> TURKIYE TRADE & OPPORTUNITY HUB SPOTLIGHT */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#0B1F3A] via-[#132B4C] to-[#0B1F3A] text-white p-8 sm:p-10 border border-[#C89B3C]/40 shadow-xl">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-[#C89B3C]">
                  {lang === "tr"
                    ? "Yeni Kaynak Merkezi · Queensland ↔ Türkiye"
                    : "Bilateral Resource Centre · Queensland ↔ Türkiye"}
                </p>
                <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl font-bold">
                  {lang === "tr"
                    ? "Queensland ↔ Türkiye Ticaret ve Fırsat Merkezi"
                    : "Queensland ↔ Türkiye Trade & Opportunity Hub"}
                </h2>
                <p className="mt-2 text-sm text-slate-300">
                  {lang === "tr"
                    ? "Brisbane 2032 altyapı ihaleleri, uygulamalı gümrük/biyogüvenlik listeleri ve Queensland hibe takipçisi."
                    : "Navigate Brisbane 2032 Olympic procurement, plain-English import/export compliance checklists, and active QLD & TIQ grants."}
                </p>
              </div>
              <Link
                href="/trade-hub"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C8102E] hover:bg-[#9E0B23] text-white font-semibold text-sm shrink-0 self-start lg:self-center transition"
              >
                {lang === "tr" ? "Ticaret Merkezini Aç" : "Explore Trade Hub"}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
              <Link
                href="/trade-hub#brisbane-2032"
                className="rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 p-5 transition"
              >
                <Trophy className="w-5 h-5 text-[#C89B3C]" />
                <h3 className="mt-3 font-serif-display text-xl font-bold">
                  {lang === "tr"
                    ? "Brisbane 2032 Altyapı Rehberi"
                    : "Brisbane 2032 Infrastructure Guide"}
                </h3>
                <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                  {lang === "tr"
                    ? "ICN Gateway, GIICA ve QTenders ile yerel ortaklık adımları."
                    : "ICN Gateway, GIICA, QTenders & QLD joint-venture pathways."}
                </p>
              </Link>

              <Link
                href="/trade-hub#checklists"
                className="rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 p-5 transition"
              >
                <ClipboardCheck className="w-5 h-5 text-[#C89B3C]" />
                <h3 className="mt-3 font-serif-display text-xl font-bold">
                  {lang === "tr"
                    ? "İthalat / İhracat Kontrol Listeleri"
                    : "Import / Export Checklists"}
                </h3>
                <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                  {lang === "tr"
                    ? "Gıda, tekstil, yapı malzemeleri, tarım, METS ve eğitim rehberleri."
                    : "DAFF BICON, ABF customs & export steps across 6 sectors."}
                </p>
              </Link>

              <Link
                href="/trade-hub#grants-tracker"
                className="rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 p-5 transition"
              >
                <Award className="w-5 h-5 text-[#C89B3C]" />
                <h3 className="mt-3 font-serif-display text-xl font-bold">
                  {lang === "tr"
                    ? "QLD KOBİ Hibe Takipçisi"
                    : "QLD Small Business Grants Tracker"}
                </h3>
                <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                  {lang === "tr"
                    ? "TIQ, EMDG, Advance QLD ve belediye destek programları."
                    : "TIQ, EMDG, Business QLD & local council workshops."}
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* MEMBERSHIP CTA BAND */}
      <section className="py-20 bg-[#0B1F3A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[#C89B3C]">
              {t.membership.eyebrow}
            </p>
            <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl font-bold">
              {t.membership.title}
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base">
              {t.membership.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MEMBERSHIP_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`rounded-2xl p-7 flex flex-col justify-between border ${
                  tier.featured
                    ? "bg-[#132B4C] border-[#C89B3C] shadow-xl"
                    : "bg-white/5 border-white/15"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Building2 className="w-5 h-5 text-[#C89B3C]" />
                    <span className="font-mono-data text-sm font-bold text-[#F3E8CE]">
                      {lang === "tr" ? tier.priceLabelTr : tier.priceLabelEn}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif-display text-2xl font-bold">
                    {lang === "tr" ? tier.nameTr : tier.nameEn}
                  </h3>
                  <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                    {lang === "tr" ? tier.eligibilityTr : tier.eligibilityEn}
                  </p>
                  <ul className="mt-5 space-y-2 text-xs text-slate-200">
                    {(lang === "tr" ? tier.featuresTr : tier.featuresEn)
                      .slice(0, 3)
                      .map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#C89B3C] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-white/10 flex flex-col gap-2">
                  <Link
                    href={`/membership?tier=${tier.id}#apply`}
                    className="w-full text-center py-2.5 rounded-xl bg-[#C8102E] hover:bg-[#9E0B23] text-white text-sm font-semibold transition"
                  >
                    {t.membership.applyOnline}
                  </Link>
                  <a
                    href={tier.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center py-2 rounded-xl border border-white/20 hover:bg-white/10 text-xs font-medium text-slate-200 transition"
                  >
                    {t.membership.downloadPdf}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
