"use client";

import React from "react";
import { Award, Briefcase, Linkedin, Mail } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { StakeholdersPartnersStrip } from "@/components/StakeholdersPartnersStrip";
import { useLanguage } from "@/components/LanguageProvider";
import { BOARD_MEMBERS } from "@/data/siteContent";

export default function AboutPage() {
  const { lang, t } = useLanguage();

  return (
    <div>
      <PageHero
        eyebrow={t.about.eyebrow}
        title={t.about.title}
        subtitle={t.about.body}
        backgroundImages={[
          "/images/hero/slider-6.jpg",
          "/images/hero/brisbane-skyline.webp",
          "/images/hero/istanbul-skyline.jpg",
        ]}
      />

      {/* Board Members Grid */}
      <section className="py-16 sm:py-20 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[#C8102E]">
              QTCCI Leadership
            </p>
            <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl font-bold text-[#0B1F3A]">
              {t.about.boardTitle}
            </h2>
            <p className="mt-3 text-slate-600">{t.about.boardSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {BOARD_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[3/4] bg-slate-100 overflow-hidden relative">
                    <img
                      src={member.imageUrl}
                      alt={member.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-[50%_15%]"
                    />
                  </div>
                  <div className="p-5">
                    <span className="inline-block px-2.5 py-1 rounded-full bg-[#F3E8CE] text-[#0B1F3A] text-[11px] font-semibold">
                      {lang === "tr" ? member.roleTr : member.roleEn}
                    </span>
                    <h3 className="mt-2.5 font-serif-display text-2xl font-bold text-[#0B1F3A]">
                      {member.name}
                    </h3>

                    <div className="mt-4 space-y-3 text-xs text-slate-600">
                      <div className="flex items-start gap-2">
                        <Briefcase className="w-4 h-4 text-[#C8102E] shrink-0 mt-0.5" />
                        <div>
                          <div className="font-semibold text-slate-800">
                            {t.about.expertise}
                          </div>
                          <div>
                            {lang === "tr"
                              ? member.expertiseTr
                              : member.expertiseEn}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-2">
                        <Award className="w-4 h-4 text-[#C89B3C] shrink-0 mt-0.5" />
                        <div>
                          <div className="font-semibold text-slate-800">
                            {t.about.qualifications}
                          </div>
                          <div>
                            {lang === "tr"
                              ? member.qualificationsTr
                              : member.qualificationsEn}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-5 py-3.5 bg-[#FAF9F6] border-t border-slate-200 flex items-center gap-3">
                  <a
                    href={`mailto:${member.email}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A] hover:text-[#C8102E]"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Email
                  </a>
                  {member.linkedinUrl && (
                    <a
                      href={member.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A] hover:text-[#C8102E]"
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                      LinkedIn
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StakeholdersPartnersStrip showSponsors={false} />
    </div>
  );
}
