"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Award, Building2, ExternalLink, Landmark } from "lucide-react";
import {
  BILATERAL_STAKEHOLDERS,
  SPONSORSHIP_TIERS,
} from "@/data/siteContent";
import { useLanguage } from "./LanguageProvider";

interface StakeholdersPartnersStripProps {
  showSponsors?: boolean;
}

export function StakeholdersPartnersStrip({
  showSponsors = true,
}: StakeholdersPartnersStripProps) {
  const { lang } = useLanguage();
  const isTr = lang === "tr";

  return (
    <section className="py-14 sm:py-16 lg:py-20 bg-[#FAF9F6] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Institutional Stakeholders & Diplomatic Channels Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#C8102E] flex items-center gap-1.5">
              <Landmark className="w-4 h-4 text-[#C89B3C]" />
              {isTr
                ? "Kurumsal Paydaşlar ve Diplomatik Kanallar"
                : "Strategic Stakeholders & Diplomatic Channels"}
            </p>
            <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl font-bold text-[#0B1F3A]">
              {isTr
                ? "Queensland–Türkiye Resmi Ticaret ve Oda Ekosistemi"
                : "Queensland–Türkiye Institutional & Trade Ecosystem"}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
              {isTr
                ? "İkili ticaret, yatırım ve konsolosluk işlemlerinizde Queensland, Avustralya ve Türkiye'nin resmi ekonomi, ihracat ve diplomasi kurumlarına doğrudan erişin."
                : "Direct access to the Queensland, Australian, and Turkish government agencies, business chambers, and diplomatic missions supporting bilateral commerce."}
            </p>
          </div>
          <Link
            href="/trade-hub"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-[#C8102E] shrink-0"
          >
            {isTr ? "Ticaret Merkezini İncele" : "Explore Trade Hub"}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 8 Institutional Stakeholder Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {BILATERAL_STAKEHOLDERS.map((item) => {
            const isTurkiye = item.region === "TR";
            return (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl bg-white border border-slate-200 hover:border-[#C89B3C] p-5 shadow-xs hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`inline-flex items-center justify-center px-2.5 py-1 rounded-lg font-mono-data text-[11px] font-bold tracking-wider ${
                        isTurkiye
                          ? "bg-[#C8102E] text-white"
                          : "bg-[#0B1F3A] text-[#F3E8CE]"
                      }`}
                    >
                      {item.code}
                    </span>
                    <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#C8102E] transition shrink-0" />
                  </div>

                  <div className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-[#C89B3C]">
                    {isTr ? item.categoryTr : item.categoryEn}
                  </div>
                  <h3 className="mt-1 font-serif-display text-lg font-bold text-[#0B1F3A] group-hover:text-[#C8102E] transition leading-snug">
                    {isTr ? item.nameTr : item.nameEn}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {isTr ? item.descTr : item.descEn}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-semibold text-[#0B1F3A] flex items-center justify-between">
                  <span>{isTr ? "Resmi Portal" : "Official Portal"}</span>
                  <span className="text-[#C8102E] group-hover:translate-x-0.5 transition">
                    ↗
                  </span>
                </div>
              </a>
            );
          })}
        </div>

        <p className="text-[11px] text-slate-500">
          {isTr
            ? "Not: Yukarıdaki bağlantılar Queensland, Avustralya ve Türkiye Cumhuriyeti'nin resmi hükümet, diplomasi ve ticaret kuruluşlarına ait bilgi amaçlı dış portallardır."
            : "Note: Links above connect to official Queensland, Australian Federal, and Republic of Türkiye government, diplomatic, and trade ecosystem portals."}
        </p>

        {/* Corporate Sponsors & Founding Partners Callout Band */}
        {showSponsors && (
          <div className="rounded-3xl bg-[#0B1F3A] text-white p-6 sm:p-8 lg:p-10 border border-[#C89B3C]/40 shadow-xl">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/15">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-[#C89B3C] flex items-center gap-1.5">
                  <Award className="w-4 h-4" />
                  {isTr
                    ? "Kurumsal Sponsorluk ve Stratejik Ortaklıklar"
                    : "Corporate Sponsors & Strategic Partners"}
                </p>
                <h3 className="mt-2 font-serif-display text-2xl sm:text-3xl font-bold text-white">
                  {isTr
                    ? "Markanızı Queensland–Türkiye İş Dünyasının Merkezine Taşıyın"
                    : "Position Your Brand at the Heart of Queensland–Türkiye Trade"}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {isTr
                    ? "Yıllık Kurumsal Sponsorluk ve Etkinlik Partnerliği paketlerimizle iş liderlerine, kamu paydaşlarına ve ikili ticaret heyetlerine doğrudan erişim kazanın."
                    : "Partner with QTCCI through Platinum, Gold, or Event sponsorships to gain year-round executive visibility, delegation access, and co-hosted industry briefings."}
                </p>
              </div>
              <Link
                href="/contact?subject=Corporate%20Sponsorship%20%26%20Partnership"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C8102E] hover:bg-[#9E0B23] text-white font-semibold text-sm shrink-0 self-start lg:self-center transition shadow-lg"
              >
                {isTr ? "Kurumsal Sponsor Olun" : "Become a Corporate Sponsor"}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              {SPONSORSHIP_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className="rounded-2xl bg-white/5 border border-white/15 p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Building2 className="w-4 h-4 text-[#C89B3C]" />
                      <span className="text-[10px] font-mono-data uppercase tracking-wider px-2 py-0.5 rounded bg-[#F3E8CE]/15 text-[#F3E8CE]">
                        {isTr ? tier.badgeTr : tier.badgeEn}
                      </span>
                    </div>
                    <h4 className="mt-3 font-serif-display text-xl font-bold text-white">
                      {isTr ? tier.nameTr : tier.nameEn}
                    </h4>
                    <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                      {isTr ? tier.summaryTr : tier.summaryEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
