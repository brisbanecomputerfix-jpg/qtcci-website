"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { InquiryForm } from "@/components/InquiryForm";
import { useLanguage } from "@/components/LanguageProvider";
import { QTCCI_CONTACT } from "@/data/siteContent";

function ContactContent() {
  const { t } = useLanguage();
  const searchParams = useSearchParams();
  const defaultSubject = searchParams.get("subject") || "";

  return (
    <div>
      <PageHero
        eyebrow={t.contact.eyebrow}
        title={t.contact.title}
        subtitle={t.contact.heading}
        backgroundImages={[
          "/images/hero/slider-5.jpg",
          "/images/hero/brisbane-skyline.webp",
        ]}
      />

      <section className="py-16 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
              <div className="relative h-36 grid grid-cols-2 overflow-hidden">
                <img
                  src="/images/hero/brisbane-skyline.webp"
                  alt="Brisbane Queensland"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <img
                  src="/images/hero/istanbul-skyline.jpg"
                  alt="Istanbul Türkiye"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/60 via-transparent to-transparent" />
                <div className="absolute bottom-2.5 left-4 right-4 flex items-center justify-between text-[11px] font-semibold uppercase tracking-widest text-[#F3E8CE]">
                  <span>Brisbane · QLD</span>
                  <span>Istanbul · Türkiye</span>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <h2 className="font-serif-display text-2xl font-bold text-[#0B1F3A]">
                  {t.contact.heading}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t.contact.body}
                </p>

                <div className="pt-4 border-t border-slate-100 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#C8102E] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-semibold uppercase text-slate-400">
                        Phone
                      </div>
                      <a
                        href={QTCCI_CONTACT.phoneHref}
                        className="font-mono-data font-bold text-[#0B1F3A] hover:text-[#C8102E]"
                      >
                        {QTCCI_CONTACT.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#C8102E] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-semibold uppercase text-slate-400">
                        Email
                      </div>
                      <a
                        href={`mailto:${QTCCI_CONTACT.email}`}
                        className="font-semibold text-[#0B1F3A] hover:text-[#C8102E]"
                      >
                        {QTCCI_CONTACT.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#C8102E] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-semibold uppercase text-slate-400">
                        Postal Address
                      </div>
                      <div className="text-slate-700">
                        {QTCCI_CONTACT.postalAddress}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center gap-4">
                  <img
                    src="/images/brand/footer-qr.png"
                    alt="QTCCI QR Code"
                    className="w-20 h-20 rounded-xl border border-slate-200 p-1"
                  />
                  <div className="text-xs text-slate-600 space-y-1">
                    <p className="font-semibold text-[#0B1F3A]">Connect Online</p>
                    <a
                      href={QTCCI_CONTACT.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-[#C8102E] hover:underline"
                    >
                      LinkedIn Company Page ↗
                    </a>
                    <a
                      href={QTCCI_CONTACT.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-[#C8102E] hover:underline"
                    >
                      Facebook Official Page ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <InquiryForm
              source="CONTACT"
              title={t.contact.formTitle}
              defaultSubject={defaultSubject}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center">Loading...</div>}>
      <ContactContent />
    </Suspense>
  );
}
