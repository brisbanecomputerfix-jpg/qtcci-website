"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Globe2,
  Handshake,
  Newspaper,
  Trophy,
  Users,
} from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { BilateralPulseWidget } from "./BilateralPulseWidget";
import { HeroBackgroundSlider } from "./HeroBackgroundSlider";
import {
  BOARD_MEMBERS,
  HERO_SLIDES,
  MEMBERSHIP_TIERS,
  PILLARS,
  SERVICES_LIST,
} from "@/data/siteContent";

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
  imageUrl: string | null;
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

const TRADE_SECTOR_THUMBNAILS = [
  "/images/services/service-5.jpg",
  "/images/services/service-3.jpg",
  "/images/services/service-2.jpg",
  "/images/pillars/connect.jpg",
  "/images/pillars/enhance.jpg",
];

const MEMBERSHIP_CTA_SLIDES = [
  {
    src: "/images/hero/istanbul-skyline.jpg",
    alt: "Istanbul skyline overlooking the Sea of Marmara",
  },
  {
    src: "/images/hero/slider-5.jpg",
    alt: "Istanbul Suleymaniye Mosque and ferries at dusk",
  },
  {
    src: "/images/hero/slider-3.jpg",
    alt: "Golden Horn and Galata Bridge at sunset in Istanbul",
  },
];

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
  const [heroIndex, setHeroIndex] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  const activeSlide = HERO_SLIDES[heroIndex] ?? HERO_SLIDES[0];

  function prevHeroSlide() {
    setHeroIndex((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }

  function nextHeroSlide() {
    setHeroIndex((i) => (i + 1) % HERO_SLIDES.length);
  }

  return (
    <div>
      {/* HERO SECTION WITH OFFICIAL QTCCI.ORG.AU 6-SLIDE BACKGROUND SLIDER */}
      <section
        className="relative overflow-hidden bg-[#0B1F3A] text-white min-h-[560px] lg:min-h-[640px] flex flex-col justify-between"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
      >
        <HeroBackgroundSlider
          slides={HERO_SLIDES}
          activeIndex={heroIndex}
          onIndexChange={setHeroIndex}
          paused={heroPaused}
          intervalMs={5500}
          overlayClassName="bg-gradient-to-r from-[#0B1F3A]/82 via-[#0B1F3A]/55 to-[#0B1F3A]/35"
        />

        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8 lg:pt-20 lg:pb-10 grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-12 items-center flex-1">
          <div className="xl:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B1F3A]/65 backdrop-blur-md border border-[#C89B3C]/50 text-xs font-semibold uppercase tracking-widest text-[#F3E8CE]">
              <span className="h-2 w-2 rounded-full bg-[#C8102E]" />
              {t.hero.eyebrow}
            </div>

            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-white drop-shadow-sm">
              {t.hero.title}
            </h1>

            <div className="w-24 h-1 bg-gradient-to-r from-[#C8102E] via-[#C89B3C] to-transparent rounded-full" />

            <p className="text-lg text-slate-100 max-w-2xl leading-relaxed drop-shadow-xs">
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
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0B1F3A]/70 hover:bg-[#0B1F3A]/90 backdrop-blur-md border border-white/30 text-white font-semibold text-sm transition"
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

          <div className="xl:col-span-5">
            <BilateralPulseWidget />
          </div>
        </div>

        {/* Interactive Slider Controls Bar */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#0B1F3A]/65 backdrop-blur-md border border-white/15 px-4 py-2.5">
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-mono-data text-xs font-bold text-[#C89B3C] shrink-0">
                {String(heroIndex + 1).padStart(2, "0")} /{" "}
                {String(HERO_SLIDES.length).padStart(2, "0")}
              </span>
              <span className="h-3.5 w-px bg-white/20 shrink-0" />
              <span className="text-xs font-semibold text-white truncate">
                {lang === "tr" ? activeSlide.labelTr : activeSlide.labelEn}
              </span>
              <span className="hidden md:inline text-xs text-slate-300 truncate">
                · {lang === "tr" ? activeSlide.captionTr : activeSlide.captionEn}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Hero slides">
                {HERO_SLIDES.map((slide, idx) => {
                  const active = idx === heroIndex;
                  return (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => setHeroIndex(idx)}
                      aria-label={`Go to slide ${idx + 1}: ${slide.labelEn}`}
                      aria-selected={active}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        active
                          ? "w-7 bg-[#C89B3C]"
                          : "w-2 bg-white/40 hover:bg-white/75"
                      }`}
                    />
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={prevHeroSlide}
                  aria-label="Previous slide"
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/15 transition cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={nextHeroSlide}
                  aria-label="Next slide"
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/15 transition cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION + METRICS + 6-SLIDE CORRIDOR GALLERY STRIP */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-200">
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

          {/* 6-Slide Bilateral Visual Showcase Strip */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => {
                  setHeroIndex(idx);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="group relative aspect-[16/10] rounded-xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-md transition text-left cursor-pointer"
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-[#0B1F3A]/20 to-transparent" />
                <div className="absolute bottom-2 left-2.5 right-2.5">
                  <div className="text-[11px] font-semibold text-white leading-tight truncate">
                    {lang === "tr" ? slide.labelTr : slide.labelEn}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4 EDITORIAL PILLARS: INFORM, GUIDE, CONNECT, ENHANCE */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          {PILLARS.map((pillar, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <div
                key={pillar.id}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-0 rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm hover:shadow-md transition"
              >
                <div
                  className={`lg:col-span-6 relative min-h-[300px] lg:min-h-[340px] overflow-hidden ${
                    reverse ? "lg:order-2" : ""
                  }`}
                >
                  <img
                    src={pillar.imageUrl}
                    alt={lang === "tr" ? pillar.titleTr : pillar.titleEn}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/40 to-transparent" />
                </div>
                <div
                  className={`lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center ${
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

      {/* CHAMBER SERVICES VISUAL PREVIEW */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#C8102E]">
                {t.services.eyebrow}
              </p>
              <h2 className="mt-1 font-serif-display text-3xl sm:text-4xl font-bold text-[#0B1F3A]">
                {t.services.title}
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-[#C8102E]"
            >
              {lang === "tr" ? "Tüm Hizmetler" : "Explore All Services"}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {SERVICES_LIST.map((svc) => (
              <Link
                key={svc.id}
                href="/services"
                className="group rounded-2xl border border-slate-200 bg-[#FAF9F6] overflow-hidden shadow-xs hover:shadow-md transition flex flex-col"
              >
                <div className="relative h-44 overflow-hidden bg-slate-100">
                  <img
                    src={svc.imageUrl}
                    alt={lang === "tr" ? svc.titleTr : svc.titleEn}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/55 via-transparent to-transparent" />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif-display text-2xl font-bold text-[#0B1F3A] group-hover:text-[#C8102E] transition">
                      {lang === "tr" ? svc.titleTr : svc.titleEn}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2">
                      {lang === "tr" ? svc.summaryTr : svc.summaryEn}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-200 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A]">
                    {lang === "tr" ? "Detaylı Bilgi" : "Learn More"}
                    <ArrowRight className="w-3.5 h-3.5 text-[#C8102E]" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* UPCOMING SEMINARS PREVIEW */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#FAF9F6] border-y border-slate-200">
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

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {seminars.map((sem, idx) => {
              const coverImage =
                sem.imageUrl || `/images/seminars/seminar-${(idx % 6) + 1}.jpg`;
              return (
                <div
                  key={sem.id}
                  className="group rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between hover:shadow-md transition"
                >
                  <div>
                    <div className="relative h-48 overflow-hidden bg-slate-100">
                      <img
                        src={coverImage}
                        alt={lang === "tr" ? sem.titleTr : sem.titleEn}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/65 via-transparent to-[#0B1F3A]/20" />
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#0B1F3A]/90 text-white backdrop-blur-xs">
                          {sem.category}
                        </span>
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-xs ${
                            sem.membersOnly
                              ? "bg-[#F3E8CE] text-[#0B1F3A]"
                              : "bg-emerald-100 text-emerald-800"
                          }`}
                        >
                          {sem.membersOnly
                            ? t.seminars.membersOnlyTag
                            : t.seminars.openTag}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 pb-0">
                      <h3 className="font-serif-display text-xl font-bold text-[#0B1F3A] leading-snug">
                        {lang === "tr" ? sem.titleTr : sem.titleEn}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 line-clamp-3">
                        {lang === "tr" ? sem.summaryTr : sem.summaryEn}
                      </p>
                    </div>
                  </div>

                  <div className="mx-6 mb-6 mt-5 pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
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
              );
            })}
          </div>
        </div>
      </section>

      {/* TRADE BOARD + NEWSROOM BENTO */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Trade Board Column */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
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
                className="text-sm font-semibold text-[#0B1F3A] hover:text-[#C8102E] shrink-0"
              >
                {lang === "tr" ? "Panoya Git →" : "Explore Board →"}
              </Link>
            </div>

            <div className="space-y-4">
              {trades.map((trd, idx) => (
                <Link
                  key={trd.id}
                  href="/trade-board"
                  className="group flex gap-4 rounded-2xl bg-[#FAF9F6] border border-slate-200 p-4 hover:border-[#C89B3C] transition shadow-xs"
                >
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden shrink-0 bg-slate-100">
                    <img
                      src={
                        TRADE_SECTOR_THUMBNAILS[
                          idx % TRADE_SECTOR_THUMBNAILS.length
                        ]
                      }
                      alt={trd.sector}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                      <span className="inline-flex items-center gap-1 font-semibold text-[#0B1F3A] truncate">
                        <Handshake className="w-3.5 h-3.5 text-[#C89B3C] shrink-0" />
                        <span className="truncate">{trd.sector}</span>
                      </span>
                      <span className="font-mono-data text-[11px] px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700 shrink-0">
                        {trd.corridor}
                      </span>
                    </div>
                    <h3 className="font-semibold text-[#0B1F3A] text-base leading-snug">
                      {trd.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 line-clamp-2">
                      {trd.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Newsroom Column */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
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
                className="text-sm font-semibold text-[#0B1F3A] hover:text-[#C8102E] shrink-0"
              >
                {lang === "tr" ? "Tüm Haberler →" : "All Articles →"}
              </Link>
            </div>

            <div className="space-y-4">
              {news.map((art) => (
                <Link
                  key={art.id}
                  href={`/news/${art.slug}`}
                  className="group flex gap-4 rounded-2xl bg-[#FAF9F6] border border-slate-200 p-4 hover:border-[#0B1F3A] transition shadow-xs"
                >
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden shrink-0 bg-slate-100">
                    <img
                      src={art.imageUrl || "/images/hero/brisbane-skyline.webp"}
                      alt={lang === "tr" ? art.titleTr : art.titleEn}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  </div>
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
      <section className="py-14 sm:py-16 lg:py-20 bg-[#FAF9F6] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#0B1F3A] text-white p-6 sm:p-8 lg:p-10 border border-[#C89B3C]/40 shadow-xl">
            <img
              src="/images/hero/slider-6.jpg"
              alt="Brisbane night skyline along the river"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#0B1F3A]/85 via-[#132B4C]/80 to-[#0B1F3A]/85 pointer-events-none" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/15">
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
                <p className="mt-2 text-sm text-slate-200">
                  {lang === "tr"
                    ? "Brisbane 2032 altyapı ihaleleri, uygulamalı gümrük/biyogüvenlik listeleri ve Queensland hibe takipçisi."
                    : "Navigate Brisbane 2032 Olympic procurement, plain-English import/export compliance checklists, and active QLD & TIQ grants."}
                </p>
              </div>
              <Link
                href="/trade-hub"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C8102E] hover:bg-[#9E0B23] text-white font-semibold text-sm shrink-0 self-start lg:self-center transition shadow-lg"
              >
                {lang === "tr" ? "Ticaret Merkezini Aç" : "Explore Trade Hub"}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="relative z-10 mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
              <Link
                href="/trade-hub#brisbane-2032"
                className="group rounded-2xl bg-[#0B1F3A]/75 hover:bg-[#0B1F3A]/90 backdrop-blur-md border border-white/20 overflow-hidden transition"
              >
                <div className="h-28 overflow-hidden relative">
                  <img
                    src="/images/hero/brisbane-skyline.webp"
                    alt="Brisbane 2032 Infrastructure"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-transparent to-transparent" />
                </div>
                <div className="p-5">
                  <Trophy className="w-5 h-5 text-[#C89B3C]" />
                  <h3 className="mt-2.5 font-serif-display text-xl font-bold">
                    {lang === "tr"
                      ? "Brisbane 2032 Altyapı Rehberi"
                      : "Brisbane 2032 Infrastructure Guide"}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                    {lang === "tr"
                      ? "ICN Gateway, GIICA ve QTenders ile yerel ortaklık adımları."
                      : "ICN Gateway, GIICA, QTenders & QLD joint-venture pathways."}
                  </p>
                </div>
              </Link>

              <Link
                href="/trade-hub#checklists"
                className="group rounded-2xl bg-[#0B1F3A]/75 hover:bg-[#0B1F3A]/90 backdrop-blur-md border border-white/20 overflow-hidden transition"
              >
                <div className="h-28 overflow-hidden relative">
                  <img
                    src="/images/services/service-5.jpg"
                    alt="Import and Export Compliance"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-transparent to-transparent" />
                </div>
                <div className="p-5">
                  <ClipboardCheck className="w-5 h-5 text-[#C89B3C]" />
                  <h3 className="mt-2.5 font-serif-display text-xl font-bold">
                    {lang === "tr"
                      ? "İthalat / İhracat Kontrol Listeleri"
                      : "Import / Export Checklists"}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                    {lang === "tr"
                      ? "Gıda, tekstil, yapı malzemeleri, tarım, METS ve eğitim rehberleri."
                      : "DAFF BICON, ABF customs & export steps across 6 sectors."}
                  </p>
                </div>
              </Link>

              <Link
                href="/trade-hub#grants-tracker"
                className="group rounded-2xl bg-[#0B1F3A]/75 hover:bg-[#0B1F3A]/90 backdrop-blur-md border border-white/20 overflow-hidden transition"
              >
                <div className="h-28 overflow-hidden relative">
                  <img
                    src="/images/pillars/enhance.jpg"
                    alt="Queensland Small Business Grants"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-transparent to-transparent" />
                </div>
                <div className="p-5">
                  <Award className="w-5 h-5 text-[#C89B3C]" />
                  <h3 className="mt-2.5 font-serif-display text-xl font-bold">
                    {lang === "tr"
                      ? "QLD KOBİ Hibe Takipçisi"
                      : "QLD Small Business Grants Tracker"}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                    {lang === "tr"
                      ? "TIQ, EMDG, Advance QLD ve belediye destek programları."
                      : "TIQ, EMDG, Business QLD & local council workshops."}
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* MEMBERSHIP CTA BAND WITH BACKGROUND SLIDER */}
      <section className="relative overflow-hidden py-14 sm:py-16 lg:py-20 bg-[#0B1F3A] text-white">
        <HeroBackgroundSlider
          slides={MEMBERSHIP_CTA_SLIDES}
          intervalMs={6500}
          overlayClassName="bg-gradient-to-b from-[#0B1F3A]/82 via-[#0B1F3A]/75 to-[#0B1F3A]/86"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[#C89B3C]">
              {t.membership.eyebrow}
            </p>
            <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl font-bold">
              {t.membership.title}
            </h2>
            <p className="mt-3 text-slate-200 text-sm sm:text-base">
              {t.membership.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {MEMBERSHIP_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`rounded-2xl p-7 flex flex-col justify-between border backdrop-blur-md ${
                  tier.featured
                    ? "bg-[#132B4C]/85 border-[#C89B3C] shadow-xl"
                    : "bg-[#0B1F3A]/75 border-white/20"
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
