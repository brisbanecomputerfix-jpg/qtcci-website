"use client";

import React from "react";
import {
  Briefcase,
  CheckCircle2,
  Globe,
  Handshake,
  Phone,
  Scale,
  Ship,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { InquiryForm } from "@/components/InquiryForm";
import { useLanguage } from "@/components/LanguageProvider";
import { QTCCI_CONTACT, SERVICES_LIST, ServiceItem } from "@/data/siteContent";

const ICON_MAP: Record<ServiceItem["iconName"], React.ReactNode> = {
  Users: <Users className="w-6 h-6 text-[#C8102E]" />,
  Globe: <Globe className="w-6 h-6 text-[#C8102E]" />,
  Handshake: <Handshake className="w-6 h-6 text-[#C8102E]" />,
  Scale: <Scale className="w-6 h-6 text-[#C8102E]" />,
  Ship: <Ship className="w-6 h-6 text-[#C8102E]" />,
  Briefcase: <Briefcase className="w-6 h-6 text-[#C8102E]" />,
};

export default function ServicesPage() {
  const { lang, t } = useLanguage();

  return (
    <div>
      <PageHero
        eyebrow={t.services.eyebrow}
        title={t.services.title}
        subtitle={t.services.body}
      />

      {/* 6 Structured Service Cards */}
      <section className="py-16 sm:py-20 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_LIST.map((svc) => (
              <div
                key={svc.id}
                className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col"
              >
                <div className="h-44 overflow-hidden bg-slate-100 relative">
                  <img
                    src={svc.imageUrl}
                    alt={lang === "tr" ? svc.titleTr : svc.titleEn}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/60 via-transparent to-transparent" />
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="h-11 w-11 rounded-xl bg-[#FAF9F6] border border-slate-200 flex items-center justify-center mb-4">
                    {ICON_MAP[svc.iconName]}
                  </div>
                  <h2 className="font-serif-display text-2xl font-bold text-[#0B1F3A]">
                    {lang === "tr" ? svc.titleTr : svc.titleEn}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {lang === "tr" ? svc.summaryTr : svc.summaryEn}
                  </p>
                  <ul className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-700">
                    {(lang === "tr" ? svc.bulletsTr : svc.bulletsEn).map(
                      (b) => (
                        <li key={b} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#C89B3C] shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Call Banner */}
          <div className="mt-12 rounded-2xl bg-[#0B1F3A] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <p className="text-sm sm:text-base text-slate-200">
                {t.services.ctaCall}
              </p>
            </div>
            <a
              href={QTCCI_CONTACT.phoneHref}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#C8102E] hover:bg-[#9E0B23] text-white font-mono-data font-bold text-base shrink-0 transition"
            >
              <Phone className="w-4 h-4" />
              {QTCCI_CONTACT.phone}
            </a>
          </div>

          {/* Consultation Inquiry Form */}
          <div className="mt-12 max-w-3xl mx-auto">
            <InquiryForm
              source="SERVICE"
              showPhone
              subjectOptions={SERVICES_LIST.map((s) =>
                lang === "tr" ? s.titleTr : s.titleEn
              )}
              title={t.services.formTitle}
              subtitle={t.services.formSubtitle}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
