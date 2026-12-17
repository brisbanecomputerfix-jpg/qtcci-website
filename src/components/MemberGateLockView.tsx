"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  FileCheck2,
  Handshake,
  Lock,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { useLanguage } from "@/components/LanguageProvider";

interface MemberGateLockViewProps {
  titleEn: string;
  titleTr: string;
  subtitleEn: string;
  subtitleTr: string;
  heroImages: string[];
  routePath: string;
  membershipStatus?: string | null;
  isSignedIn: boolean;
}

export function MemberGateLockView({
  titleEn,
  titleTr,
  subtitleEn,
  subtitleTr,
  heroImages,
  routePath,
  membershipStatus,
  isSignedIn,
}: MemberGateLockViewProps) {
  const { lang } = useLanguage();
  const isTr = lang === "tr";
  const loginHref = `/login?next=${encodeURIComponent(routePath)}`;

  return (
    <div>
      <PageHero
        eyebrow={isTr ? "QTCCI Üyelere Özel Erişim" : "QTCCI Members-Only Access"}
        title={isTr ? titleTr : titleEn}
        subtitle={isTr ? subtitleTr : subtitleEn}
        backgroundImages={heroImages}
      />

      <section className="py-16 sm:py-20 bg-[#FAF9F6]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#0B1F3A] text-white border border-[#C89B3C]/50 shadow-2xl overflow-hidden relative">
            <div className="h-1.5 w-full bg-gradient-to-r from-[#C8102E] via-[#C89B3C] to-[#0B1F3A]" />
            <div className="p-8 sm:p-12 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C89B3C]/15 border border-[#C89B3C]/40 text-xs font-bold uppercase tracking-widest text-[#F3E8CE]">
                  <Lock className="w-3.5 h-3.5 text-[#C89B3C]" />
                  {isTr ? "Üyelik Korumalı Bölüm" : "Member-Gated Section"}
                </div>

                {isSignedIn && membershipStatus && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-300/40 text-xs font-semibold text-amber-200">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    {isTr ? "Üyelik Durumu: " : "Account Status: "}
                    {membershipStatus}
                  </span>
                )}
              </div>

              {isSignedIn ? (
                <>
                  <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-white">
                    {isTr
                      ? "Bu bölüm Aktif QTCCI Üyeliği gerektirir"
                      : "Active QTCCI Membership Required"}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                    {isTr
                      ? `Hesabınız şu anda "${membershipStatus || "PENDING"}" durumundadır. Yönetim Kurulu onayınız tamamlandıktan ve üyeliğiniz AKTİF duruma geçtikten sonra bu bölüme tam erişim açılır.`
                      : `Your account is currently listed as "${membershipStatus || "PENDING"}". Full access to this section unlocks automatically once QTCCI Board review activates your membership.`}
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      href="/portal"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#C89B3C] hover:bg-[#b88b2c] text-[#0B1F3A] text-sm font-bold transition"
                    >
                      {isTr ? "Üye Portalıma Dön" : "Open Member Portal"}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/25 text-white hover:bg-white/10 text-sm font-semibold transition"
                    >
                      {isTr ? "Sekreterlik ile İletişime Geç" : "Contact Secretariat"}
                    </Link>
                  </div>
                </>
              ) : (
                <>
                  <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-white">
                    {isTr
                      ? "Tam Erişim İçin QTCCI Üye Girişi Yapın"
                      : "Sign In as an Active QTCCI Member"}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                    {isTr
                      ? "Bu bölüm QTCCI Yönetimi tarafından yalnızca onaylı ve aktif Oda üyelerine açılmıştır. Giriş yaparak ikili ticaret ağına, üye avantajlarına ve üyelere özel kasaya erişebilirsiniz."
                      : "This section is reserved for verified, active members of the Queensland Turkish Chamber of Commerce & Industry. Sign in with your member credentials or submit a membership application to unlock full access."}
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      href={loginHref}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#C8102E] hover:bg-[#9E0B23] text-white text-sm font-bold transition shadow-lg"
                    >
                      {isTr ? "Üye Girişi Yap" : "Sign In to Unlock"}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      href="/membership#apply"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F3E8CE] hover:bg-[#ebd9ad] text-[#0B1F3A] text-sm font-bold transition"
                    >
                      {isTr ? "QTCCI Üyeliğine Başvur" : "Apply for Membership"}
                    </Link>
                  </div>
                </>
              )}

              <div className="pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                {[
                  {
                    icon: Building2,
                    en: "Verified Member Directory",
                    tr: "Doğrulanmış Üye Rehberi",
                  },
                  {
                    icon: Handshake,
                    en: "Direct Trade Board Contacts",
                    tr: "Doğrudan Ticaret İletişimi",
                  },
                  {
                    icon: Award,
                    en: "Members-Only Vault & Perks",
                    tr: "Özel Kasa ve Üye Avantajları",
                  },
                  {
                    icon: FileCheck2,
                    en: "Chamber Visa & Support Desk",
                    tr: "Oda Vize ve Destek Masası",
                  },
                ].map((chip) => {
                  const Icon = chip.icon;
                  return (
                    <div
                      key={chip.en}
                      className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-3 flex items-center gap-2.5 text-slate-200"
                    >
                      <Icon className="w-4 h-4 text-[#C89B3C] shrink-0" />
                      <span className="font-medium">
                        {isTr ? chip.tr : chip.en}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function TeaserUpgradeBanner({
  routePath,
  titleEn = "Preview Mode — Unlock Full Access with QTCCI Membership",
  titleTr = "Önizleme Modu — QTCCI Üyeliği ile Tam Erişimi Açın",
  descriptionEn = "Active QTCCI members unlock complete business details, direct contact channels, compliance toolkits, and exclusive bilateral resources.",
  descriptionTr = "Aktif QTCCI üyeleri tüm firma detaylarına, doğrudan iletişim kanallarına, uyum rehberlerine ve ikili ticaret kaynaklarına tam erişim sağlar.",
}: {
  routePath: string;
  titleEn?: string;
  titleTr?: string;
  descriptionEn?: string;
  descriptionTr?: string;
}) {
  const { lang } = useLanguage();
  const isTr = lang === "tr";

  return (
    <div className="rounded-2xl bg-gradient-to-r from-[#0B1F3A] to-[#132B4C] text-white border border-[#C89B3C]/50 p-6 sm:p-7 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-5">
      <div className="space-y-1.5 max-w-2xl">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#C89B3C]">
          <Sparkles className="w-3.5 h-3.5" />
          {isTr ? "Üyelere Özel Tam İçerik" : "Member Teaser Preview"}
        </div>
        <h3 className="font-serif-display text-2xl font-bold text-white">
          {isTr ? titleTr : titleEn}
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          {isTr ? descriptionTr : descriptionEn}
        </p>
      </div>
      <div className="flex flex-wrap gap-2.5 shrink-0">
        <Link
          href={`/login?next=${encodeURIComponent(routePath)}`}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#C8102E] hover:bg-[#9E0B23] text-white text-xs sm:text-sm font-semibold transition"
        >
          <Lock className="w-3.5 h-3.5" />
          {isTr ? "Üye Girişi" : "Sign In"}
        </Link>
        <Link
          href="/membership#apply"
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#F3E8CE] hover:bg-[#ebd9ad] text-[#0B1F3A] text-xs sm:text-sm font-bold transition"
        >
          {isTr ? "Üye Ol →" : "Join QTCCI →"}
        </Link>
      </div>
    </div>
  );
}
