"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, FileDown } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { MembershipApplyForm } from "@/components/MembershipApplyForm";
import { useLanguage } from "@/components/LanguageProvider";
import { MEMBERSHIP_TIERS } from "@/data/siteContent";

const TIER_IMAGES: Record<"CORPORATE" | "INDIVIDUAL" | "STUDENT", string> = {
  CORPORATE: "/images/hero/brisbane-skyline.webp",
  INDIVIDUAL: "/images/pillars/connect.jpg",
  STUDENT: "/images/seminars/seminar-4.jpg",
};

function MembershipContent() {
  const { lang, t } = useLanguage();
  const searchParams = useSearchParams();
  const [selectedTier, setSelectedTier] = useState<
    "CORPORATE" | "INDIVIDUAL" | "STUDENT"
  >("CORPORATE");

  useEffect(() => {
    const q = searchParams.get("tier")?.toUpperCase();
    if (q === "CORPORATE" || q === "INDIVIDUAL" || q === "STUDENT") {
      setSelectedTier(q);
    }
  }, [searchParams]);

  return (
    <div>
      <PageHero
        eyebrow={t.membership.eyebrow}
        title={t.membership.title}
        subtitle={t.membership.subtitle}
        backgroundImages={[
          "/images/hero/slider-5.jpg",
          "/images/pillars/connect.jpg",
        ]}
      />

      <section className="py-16 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Tier Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {MEMBERSHIP_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`group rounded-2xl bg-white border overflow-hidden flex flex-col justify-between transition ${
                  selectedTier === tier.id
                    ? "border-[#C8102E] ring-2 ring-[#C8102E]/15 shadow-lg"
                    : "border-slate-200 shadow-xs"
                }`}
              >
                <div>
                  <div className="relative h-40 overflow-hidden bg-slate-100">
                    <img
                      src={TIER_IMAGES[tier.id]}
                      alt={lang === "tr" ? tier.nameTr : tier.nameEn}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/55 via-[#0B1F3A]/10 to-transparent" />
                    <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-widest text-[#F3E8CE]">
                        {tier.id}
                      </span>
                      <span className="font-mono-data text-xs font-bold text-[#0B1F3A] bg-[#F3E8CE] px-3 py-1 rounded-full shadow-xs">
                        {lang === "tr" ? tier.priceLabelTr : tier.priceLabelEn}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 pb-0">
                    <h2 className="font-serif-display text-3xl font-bold text-[#0B1F3A]">
                      {lang === "tr" ? tier.nameTr : tier.nameEn}
                    </h2>
                    <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                      {lang === "tr" ? tier.eligibilityTr : tier.eligibilityEn}
                    </p>

                    <ul className="mt-6 space-y-2.5 text-sm text-slate-700">
                      {(lang === "tr" ? tier.featuresTr : tier.featuresEn).map(
                        (feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <Check className="w-4 h-4 text-[#C8102E] shrink-0 mt-1" />
                            <span>{feat}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                </div>

                <div className="mx-6 mb-6 mt-6 pt-5 border-t border-slate-100 space-y-2.5">
                  <a
                    href="#apply"
                    onClick={() => setSelectedTier(tier.id)}
                    className="block w-full text-center py-3 rounded-xl bg-[#0B1F3A] hover:bg-[#132B4C] text-white text-sm font-semibold transition"
                  >
                    {t.membership.applyOnline}
                  </a>
                  <a
                    href={tier.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-700 transition"
                  >
                    <FileDown className="w-4 h-4 text-[#C89B3C]" />
                    {t.membership.downloadPdf}
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-[#F3E8CE]/60 border border-[#C89B3C]/40 px-5 py-4 text-xs sm:text-sm text-[#0B1F3A]">
            {t.membership.boardNote}
          </div>

          {/* Interactive Online Form */}
          <div id="apply" className="scroll-mt-36 lg:scroll-mt-20">
            <MembershipApplyForm
              selectedTier={selectedTier}
              onTierChange={setSelectedTier}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default function MembershipPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center">Loading...</div>}>
      <MembershipContent />
    </Suspense>
  );
}
