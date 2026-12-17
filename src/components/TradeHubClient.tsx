"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  ExternalLink,
  Factory,
  Landmark,
  PackageCheck,
  RotateCcw,
  Search,
  ShieldCheck,
  Ship,
  Trophy,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { InquiryForm } from "@/components/InquiryForm";
import { useLanguage } from "@/components/LanguageProvider";
import { TeaserUpgradeBanner } from "@/components/MemberGateLockView";
import type { AccessMode } from "@/lib/accessControl";
import {
  BRISBANE_2032_PORTALS,
  BRISBANE_2032_SECTORS,
  BRISBANE_2032_STEPS,
  QLD_GRANTS,
  TRADE_CHECKLISTS,
} from "@/data/tradeHubData";

export function TradeHubClient({
  accessMode,
  isMember,
}: {
  accessMode: AccessMode;
  isMember: boolean;
}) {
  const { lang } = useLanguage();
  const isTr = lang === "tr";
  const isTeaserLocked = accessMode === "TEASER" && !isMember;

  // Interactive Checklists state
  const [direction, setDirection] = useState<"IMPORT_FROM_TR" | "EXPORT_TO_TR">(
    "IMPORT_FROM_TR"
  );
  const directionLists = useMemo(
    () => TRADE_CHECKLISTS.filter((c) => c.direction === direction),
    [direction]
  );
  const [selectedChecklistId, setSelectedChecklistId] = useState<string>("import-food");
  const activeChecklist =
    directionLists.find((c) => c.id === selectedChecklistId) ?? directionLists[0];
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  // Grants Tracker state
  const [grantCategory, setGrantCategory] = useState<
    "ALL" | "EXPORT" | "GROWTH" | "INNOVATION" | "COUNCIL"
  >("ALL");
  const [grantSearch, setGrantSearch] = useState("");

  const filteredGrants = useMemo(() => {
    const q = grantSearch.trim().toLowerCase();
    return QLD_GRANTS.filter((g) => {
      if (grantCategory !== "ALL" && g.category !== grantCategory) return false;
      if (!q) return true;
      return [
        g.titleEn,
        g.titleTr,
        g.provider,
        g.summaryEn,
        g.summaryTr,
        g.eligibilityEn,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [grantCategory, grantSearch]);

  function switchDirection(next: "IMPORT_FROM_TR" | "EXPORT_TO_TR") {
    setDirection(next);
    const first = TRADE_CHECKLISTS.find((c) => c.direction === next);
    if (first) setSelectedChecklistId(first.id);
  }

  function toggleStep(id: string) {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function resetCurrentChecklist() {
    setCheckedIds((prev) => {
      const next = { ...prev };
      for (const item of activeChecklist.items) {
        delete next[item.id];
      }
      return next;
    });
  }

  const completedCount = activeChecklist.items.filter(
    (item) => checkedIds[item.id]
  ).length;
  const totalCount = activeChecklist.items.length;
  const progressPct = Math.round((completedCount / totalCount) * 100);

  return (
    <div>
      <PageHero
        eyebrow={
          isTr
            ? "Queensland ↔ Türkiye Ticaret ve Fırsat Merkezi"
            : "Queensland ↔ Türkiye Trade & Opportunity Hub"
        }
        title={
          isTr
            ? "Brisbane 2032, İthalat/İhracat Rehberleri ve QLD Hibe Takibi"
            : "Brisbane 2032 Infrastructure, Import/Export & QLD Grants Hub"
        }
        subtitle={
          isTr
            ? "Türk mühendislik ve tedarik firmaları için Brisbane 2032 ihale yol haritası, Avustralya–Türkiye gümrük/biyogüvenlik kontrol listeleri ve güncel Queensland KOBİ destekleri tek merkezde."
            : "Your authoritative corridor guide for Brisbane 2032 procurement, plain-English Australian–Turkish import/export compliance checklists, and active Queensland & TIQ small business grants."
        }
        backgroundImages={[
          "/images/hero/brisbane-skyline.webp",
          "/images/hero/istanbul-skyline.jpg",
          "/images/hero/slider-3.jpg",
        ]}
      />

      {/* Sticky Quick-Jump Bar */}
      <div className="bg-white border-b border-slate-200 lg:sticky lg:top-[42px] z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center gap-2.5">
          <a
            href="#brisbane-2032"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#132B4C] transition"
          >
            <Trophy className="w-3.5 h-3.5 text-[#C89B3C]" />
            {isTr ? "Brisbane 2032 Rehberi" : "Brisbane 2032 Guide"}
          </a>
          <a
            href="#checklists"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAF9F6] border border-slate-300 text-[#0B1F3A] text-xs font-semibold hover:border-[#C8102E] transition"
          >
            <ClipboardCheck className="w-3.5 h-3.5 text-[#C8102E]" />
            {isTr ? "İthalat / İhracat Kontrol Listeleri" : "Import / Export Checklists"}
          </a>
          <a
            href="#grants-tracker"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAF9F6] border border-slate-300 text-[#0B1F3A] text-xs font-semibold hover:border-[#C8102E] transition"
          >
            <Landmark className="w-3.5 h-3.5 text-[#C89B3C]" />
            {isTr ? "QLD Hibe ve Destek Takibi" : "QLD Grants Tracker"}
          </a>
          <a
            href="#hub-advisory"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#C8102E]/10 text-[#C8102E] text-xs font-semibold hover:bg-[#C8102E]/20 transition sm:ml-auto"
          >
            {isTr ? "Danışmanlık Talep Et →" : "Request Trade Advisory →"}
          </a>
        </div>
      </div>

      {/* SECTION 1: BRISBANE 2032 OLYMPICS & INFRASTRUCTURE GUIDE */}
      <section id="brisbane-2032" className="py-16 sm:py-20 bg-[#FAF9F6] scroll-mt-36 lg:scroll-mt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#C8102E] flex items-center gap-1.5">
                <Trophy className="w-4 h-4 text-[#C89B3C]" />
                {isTr
                  ? "Bölüm 01 · Olimpiyat ve Altyapı Tedarik Zinciri"
                  : "Section 01 · Olympic & Infrastructure Supply Chains"}
              </p>
              <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl font-bold text-[#0B1F3A]">
                {isTr
                  ? "Brisbane 2032 Olimpiyatları ve Altyapı İhale Rehberi"
                  : "Brisbane 2032 Olympics & Infrastructure Procurement Guide"}
              </h2>
              <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                {isTr
                  ? "GIICA tarafından koordine edilen 17 yeni ve yenilenmiş tesis ile Güneydoğu Queensland ulaşım/konaklama yatırımları, Türk mühendislik, yapı malzemesi ve otomasyon firmaları için güçlü ortaklık fırsatları sunmaktadır."
                  : "With GIICA delivering 17 new and upgraded venues alongside South East Queensland transport, housing, and energy upgrades, Turkish engineering, construction, and manufacturing firms have a multi-year window to partner with local Queensland contractors."}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/directory"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#132B4C]"
              >
                {isTr ? "QLD Ortaklarını İncele" : "Find QLD Partners"}
                <ArrowRight className="w-3.5 h-3.5 text-[#C89B3C]" />
              </Link>
              <Link
                href="/trade-board"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-[#0B1F3A] text-xs font-semibold hover:border-[#0B1F3A]"
              >
                {isTr ? "Ticaret Panosuna Git" : "Open Trade Board"}
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {BRISBANE_2032_PORTALS.map((portal, idx) => {
              const portalImages = [
                "/images/hero/brisbane-skyline.webp",
                "/images/hero/slider-4.jpg",
                "/images/hero/slider-6.jpg",
              ];
              return (
                <div
                  key={portal.name}
                  className="group rounded-2xl bg-[#0B1F3A] text-white border border-[#C89B3C]/40 overflow-hidden flex flex-col justify-between shadow-sm"
                >
                  <div>
                    <div className="relative h-28 overflow-hidden">
                      <img
                        src={portalImages[idx % portalImages.length]}
                        alt={portal.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A] via-[#0B1F3A]/45 to-transparent" />
                      <div className="absolute bottom-2.5 left-6 right-6 text-[11px] font-mono-data uppercase tracking-wider text-[#C89B3C]">
                        {portal.operator}
                      </div>
                    </div>
                    <div className="px-6 pt-3">
                      <h3 className="font-serif-display text-2xl font-bold text-white">
                        {portal.name}
                      </h3>
                      <p className="mt-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {isTr ? portal.roleTr : portal.roleEn}
                      </p>
                    </div>
                  </div>
                  <div className="p-6 pt-5">
                    <a
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-[#C8102E] hover:bg-[#9E0B23] text-white text-xs font-semibold transition"
                    >
                      {isTr ? portal.ctaTr : portal.ctaEn}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          <div>
            <h3 className="font-serif-display text-2xl font-bold text-[#0B1F3A] mb-5">
              {isTr
                ? "Türk ve QLD Firmaları İçin 4 Adımda İhalelere Hazırlık"
                : "4-Step Pathway to Win Brisbane 2032 Work Packages"}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
              {BRISBANE_2032_STEPS.map((st) => (
                <div
                  key={st.step}
                  className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between shadow-xs"
                >
                  <div>
                    <div className="font-mono-data text-2xl font-bold text-[#C8102E]">
                      {st.step}
                    </div>
                    <h4 className="mt-2 font-serif-display text-xl font-bold text-[#0B1F3A]">
                      {isTr ? st.titleTr : st.titleEn}
                    </h4>
                    <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                      {isTr ? st.descTr : st.descEn}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-semibold text-[#0B1F3A] flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#C89B3C] shrink-0" />
                    {isTr ? st.actionTr : st.actionEn}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-serif-display text-2xl font-bold text-[#0B1F3A] mb-5">
              {isTr
                ? "Öne Çıkan 6 İkili Tedarik Sektörü"
                : "High-Potential Sectors for Turkish–Queensland Partnerships"}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {BRISBANE_2032_SECTORS.map((sec) => (
                <div
                  key={sec.titleEn}
                  className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3 shadow-xs"
                >
                  <div className="flex items-start gap-2.5">
                    <Factory className="w-5 h-5 text-[#C8102E] shrink-0 mt-0.5" />
                    <h4 className="font-serif-display text-xl font-bold text-[#0B1F3A]">
                      {isTr ? sec.titleTr : sec.titleEn}
                    </h4>
                  </div>
                  <div className="text-xs space-y-1.5 pt-2 border-t border-slate-100">
                    <div>
                      <span className="font-semibold text-[#0B1F3A]">
                        {isTr ? "Türkiye Gücü: " : "Turkish Capability: "}
                      </span>
                      <span className="text-slate-600">
                        {isTr ? sec.turkishStrengthTr : sec.turkishStrengthEn}
                      </span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#C8102E]">
                        {isTr ? "QLD Talebi: " : "Queensland Demand: "}
                      </span>
                      <span className="text-slate-600">
                        {isTr ? sec.qldDemandTr : sec.qldDemandEn}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {isTeaserLocked ? (
        <section id="checklists" className="py-16 bg-white border-y border-slate-200">
          <div id="grants-tracker" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <TeaserUpgradeBanner
              routePath="/trade-hub"
              titleEn="Unlock Import/Export Checklists & Live QLD Grants Tracker"
              titleTr="İthalat/İhracat Kontrol Listeleri ve QLD Hibe Takibini Açın"
              descriptionEn="You have previewed the Brisbane 2032 Infrastructure Guide. Sign in as an active QTCCI member to access interactive border/BICON compliance checklists and the curated Queensland & TIQ Grants Tracker."
              descriptionTr="Brisbane 2032 Altyapı Rehberini görüntülediniz. İnteraktif gümrük/BICON kontrol listelerine ve güncel Queensland & TIQ Hibe Takipçisine erişmek için aktif QTCCI üyesi olarak giriş yapın."
            />
          </div>
        </section>
      ) : (
        <>
          {/* SECTION 2: PRACTICAL IMPORT / EXPORT CHECKLISTS */}
          <section
            id="checklists"
            className="py-16 sm:py-20 bg-white border-y border-slate-200 scroll-mt-36 lg:scroll-mt-28"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="max-w-3xl">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#C8102E] flex items-center gap-1.5">
                    <Ship className="w-4 h-4 text-[#C89B3C]" />
                    {isTr
                      ? "Bölüm 02 · Uygulamalı Gümrük ve Biyogüvenlik Rehberi"
                      : "Section 02 · Plain-English Border & Compliance Checklists"}
                  </p>
                  <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl font-bold text-[#0B1F3A]">
                    {isTr
                      ? "Pratik İthalat / İhracat Kontrol Listeleri"
                      : "Practical Import & Export Readiness Checklists"}
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-slate-600">
                    {isTr
                      ? "Ticaret yönünü ve sektörünüzü seçerek sevkiyat öncesi adımları interaktif olarak işaretleyin."
                      : "Select your trade direction and sector below, then tick off each compliance step before booking freight or issuing purchase orders."}
                  </p>
                </div>

                <div className="inline-flex rounded-xl bg-[#FAF9F6] border border-slate-200 p-1 self-start">
                  <button
                    type="button"
                    onClick={() => switchDirection("IMPORT_FROM_TR")}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      direction === "IMPORT_FROM_TR"
                        ? "bg-[#0B1F3A] text-white shadow-xs"
                        : "text-slate-600 hover:text-[#0B1F3A]"
                    }`}
                  >
                    {isTr
                      ? "İthalat: Türkiye → Avustralya"
                      : "Importing: Türkiye → Australia"}
                  </button>
                  <button
                    type="button"
                    onClick={() => switchDirection("EXPORT_TO_TR")}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      direction === "EXPORT_TO_TR"
                        ? "bg-[#C8102E] text-white shadow-xs"
                        : "text-slate-600 hover:text-[#0B1F3A]"
                    }`}
                  >
                    {isTr
                      ? "İhracat: Queensland → Türkiye"
                      : "Exporting: Queensland → Türkiye"}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {directionLists.map((list) => {
                  const active = list.id === activeChecklist.id;
                  return (
                    <button
                      key={list.id}
                      type="button"
                      onClick={() => setSelectedChecklistId(list.id)}
                      className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                        active
                          ? "bg-[#F3E8CE] border-[#C89B3C] text-[#0B1F3A]"
                          : "bg-[#FAF9F6] border-slate-200 text-slate-700 hover:border-slate-300"
                      }`}
                    >
                      {isTr ? list.categoryTr : list.categoryEn}
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl bg-[#FAF9F6] border border-slate-200 p-6 sm:p-8 space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0B1F3A] text-[#F3E8CE] text-[11px] font-mono-data font-semibold">
                      <PackageCheck className="w-3.5 h-3.5 text-[#C89B3C]" />
                      {activeChecklist.agencyBadge}
                    </div>
                    <h3 className="mt-2 font-serif-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                      {isTr ? activeChecklist.categoryTr : activeChecklist.categoryEn}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      {isTr ? activeChecklist.subtitleTr : activeChecklist.subtitleEn}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <div className="bg-white rounded-xl border border-slate-200 px-4 py-2.5 min-w-[180px]">
                      <div className="flex items-center justify-between text-xs font-semibold text-[#0B1F3A]">
                        <span>{isTr ? "Hazırlık Durumu" : "Readiness"}</span>
                        <span className="font-mono-data">
                          {completedCount} / {totalCount}
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className="h-full bg-emerald-600 transition-all duration-300"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={resetCurrentChecklist}
                      className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-white border border-slate-300 text-xs font-semibold text-slate-600 hover:text-[#0B1F3A] cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      {isTr ? "Sıfırla" : "Reset"}
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  {activeChecklist.items.map((item) => {
                    const checked = Boolean(checkedIds[item.id]);
                    return (
                      <label
                        key={item.id}
                        className={`flex items-start gap-3.5 rounded-xl border p-4 cursor-pointer transition ${
                          checked
                            ? "bg-emerald-50/70 border-emerald-300"
                            : "bg-white border-slate-200 hover:border-[#0B1F3A]/40"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleStep(item.id)}
                          className="mt-1 h-4 w-4 rounded text-emerald-600 shrink-0"
                        />
                        <div className="flex-1">
                          <div
                            className={`font-semibold text-sm ${
                              checked
                                ? "text-emerald-900 line-through"
                                : "text-[#0B1F3A]"
                            }`}
                          >
                            {isTr ? item.titleTr : item.titleEn}
                          </div>
                          <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                            {isTr ? item.detailTr : item.detailEn}
                          </p>
                        </div>
                        {checked && (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        )}
                      </label>
                    );
                  })}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-[11px] text-slate-500">
                    {isTr
                      ? "Not: Sevkiyat öncesi güncel mevzuat ve tarife koşullarını resmi kurumlardan veya lisanslı gümrük müşavirinizden doğrulayınız."
                      : "Guidance note: Always confirm product-specific rules on official government portals or with a licensed Australian customs broker prior to dispatch."}
                  </p>
                  <a
                    href={activeChecklist.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#132B4C]"
                  >
                    {isTr
                      ? activeChecklist.officialLabelTr
                      : activeChecklist.officialLabelEn}
                    <ExternalLink className="w-3.5 h-3.5 text-[#C89B3C]" />
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 3: QLD SMALL BUSINESS GRANTS TRACKER */}
          <section id="grants-tracker" className="py-16 sm:py-20 bg-[#FAF9F6] scroll-mt-36 lg:scroll-mt-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-widest text-[#C8102E] flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-[#C89B3C]" />
                  {isTr
                    ? "Bölüm 03 · Queensland Hükümeti, TIQ ve Belediye Programları"
                    : "Section 03 · Curated QLD Government, TIQ & Council Programs"}
                </p>
                <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl font-bold text-[#0B1F3A]">
                  {isTr
                    ? "QLD Küçük İşletme Hibeleri ve Destek Takipçisi"
                    : "QLD Small Business Grants & Export Support Tracker"}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-600">
                  {isTr
                    ? "Türk-Avustralya KOBİ'lerinin arama zahmetini ortadan kaldırmak için Queensland Hükümeti, TIQ, Austrade ve yerel belediye desteklerini bir araya getirdik."
                    : "Curated active Queensland Government grants, Trade and Investment Queensland (TIQ) export assistance, Federal R&D/EMDG schemes, and local council business workshops."}
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xs">
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: "ALL", en: "All Programs", tr: "Tüm Programlar" },
                    { id: "EXPORT", en: "Export & TIQ", tr: "İhracat & TIQ" },
                    { id: "GROWTH", en: "SME Growth", tr: "KOBİ Büyüme" },
                    { id: "INNOVATION", en: "Innovation & R&D", tr: "İnovasyon & Ar-Ge" },
                    { id: "COUNCIL", en: "Local Councils", tr: "Belediye Atölyeleri" },
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setGrantCategory(cat.id as typeof grantCategory)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                        grantCategory === cat.id
                          ? "bg-[#0B1F3A] text-white"
                          : "bg-[#FAF9F6] border border-slate-200 text-slate-700 hover:border-slate-300"
                      }`}
                    >
                      {isTr ? cat.tr : cat.en}
                    </button>
                  ))}
                </div>

                <div className="relative min-w-[240px]">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={grantSearch}
                    onChange={(e) => setGrantSearch(e.target.value)}
                    placeholder={
                      isTr ? "Program veya kurum ara..." : "Search grants, TIQ, council..."
                    }
                    className="w-full pl-10 pr-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredGrants.map((grant) => (
                  <div
                    key={grant.id}
                    className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs flex flex-col justify-between hover:shadow-md transition"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#F3E8CE] text-[#0B1F3A] text-[11px] font-bold">
                          {grant.category}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold">
                          {isTr ? grant.statusTr : grant.statusEn}
                        </span>
                      </div>

                      <h3 className="font-serif-display text-2xl font-bold text-[#0B1F3A] leading-snug">
                        {isTr ? grant.titleTr : grant.titleEn}
                      </h3>
                      <div className="mt-1 text-xs font-semibold text-[#C8102E] flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 shrink-0" />
                        {grant.provider}
                      </div>

                      <div className="mt-3 rounded-xl bg-[#FAF9F6] border border-slate-200 px-3 py-2 text-xs font-mono-data font-semibold text-[#0B1F3A]">
                        {isTr ? grant.amountTr : grant.amountEn}
                      </div>

                      <p className="mt-3 text-xs text-slate-600 leading-relaxed">
                        {isTr ? grant.summaryTr : grant.summaryEn}
                      </p>

                      <p className="mt-3 pt-3 border-t border-slate-100 text-[11px] text-slate-500">
                        <span className="font-semibold text-slate-700">
                          {isTr ? "Uygunluk: " : "Eligibility: "}
                        </span>
                        {isTr ? grant.eligibilityTr : grant.eligibilityEn}
                      </p>
                    </div>

                    <a
                      href={grant.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-[#132B4C] text-white text-xs font-semibold transition"
                    >
                      {isTr ? "Resmi Program Sayfası" : "Visit Official Program"}
                      <ExternalLink className="w-3.5 h-3.5 text-[#C89B3C]" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* SECTION 4: REQUEST TAILORED TRADE HUB ADVISORY */}
      <section
        id="hub-advisory"
        className="py-16 bg-white border-t border-slate-200 scroll-mt-36 lg:scroll-mt-28"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C8102E] mb-2">
            <Compass className="w-4 h-4 text-[#C89B3C]" />
            {isTr ? "QTCCI Ticaret Masası" : "QTCCI Bilateral Trade Desk"}
          </div>
          <InquiryForm
            source="SERVICE"
            showPhone
            subjectOptions={[
              "Brisbane 2032 Partnership & Procurement",
              "Importing from Türkiye (BICON / Customs)",
              "Exporting from Queensland to Türkiye",
              "QLD / TIQ Small Business Grants Guidance",
            ]}
            title={
              isTr
                ? "Queensland ↔ Türkiye Ticaret Danışmanlığı İsteyin"
                : "Request Queensland ↔ Türkiye Trade Desk Support"
            }
            subtitle={
              isTr
                ? "Brisbane 2032 ortaklıkları, ithalat/ihracat uyumu veya hibe yönlendirmesi için uzman ekibimize ulaşın."
                : "Need introductions to licensed Queensland partners, customs brokers, or grant advisors? Message the QTCCI Trade Desk."
            }
          />
        </div>
      </section>
    </div>
  );
}
