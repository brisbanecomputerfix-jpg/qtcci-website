"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  BadgeCheck,
  Building2,
  Globe,
  Linkedin,
  MapPin,
  Search,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { useLanguage } from "@/components/LanguageProvider";
import { TeaserUpgradeBanner } from "@/components/MemberGateLockView";
import type { AccessMode } from "@/lib/accessControl";

interface DirectoryMember {
  id: string;
  fullName: string;
  memberNumber: string | null;
  membershipTier: string;
  companyName: string | null;
  position: string | null;
  industry: string | null;
  bio: string | null;
  city: string | null;
  country: string | null;
  tradeFocus: string | null;
  website: string | null;
  linkedinUrl: string | null;
  avatarUrl: string | null;
}

function DirectoryContent({
  accessMode,
  isMember,
}: {
  accessMode: AccessMode;
  isMember: boolean;
}) {
  const { lang, t } = useLanguage();
  const isTr = lang === "tr";
  const searchParams = useSearchParams();
  const highlightMember = searchParams.get("member") || "";

  const [members, setMembers] = useState<DirectoryMember[]>([]);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [industry, setIndustry] = useState("");
  const [country, setCountry] = useState("");
  const [tier, setTier] = useState("");

  useEffect(() => {
    fetch("/api/directory", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { members: [] }))
      .then((d) => {
        setMembers(d.members ?? []);
        setTotalCount(
          typeof d.totalCount === "number"
            ? d.totalCount
            : (d.members ?? []).length
        );
      })
      .finally(() => setLoading(false));
  }, []);

  const showTeaser = accessMode === "TEASER" && !isMember;

  const industries = useMemo(
    () =>
      Array.from(
        new Set(members.map((m) => m.industry).filter(Boolean) as string[])
      ).sort(),
    [members]
  );

  const countries = useMemo(
    () =>
      Array.from(
        new Set(members.map((m) => m.country).filter(Boolean) as string[])
      ).sort(),
    [members]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return members.filter((m) => {
      if (industry && m.industry !== industry) return false;
      if (country && m.country !== country) return false;
      if (tier && m.membershipTier !== tier) return false;
      if (!q) return true;
      return [
        m.fullName,
        m.companyName,
        m.industry,
        m.tradeFocus,
        m.city,
        m.bio,
        m.memberNumber,
      ]
        .filter(Boolean)
        .some((v) => v!.toLowerCase().includes(q));
    });
  }, [members, query, industry, country, tier]);

  return (
    <div>
      <PageHero
        eyebrow={t.directory.eyebrow}
        title={t.directory.title}
        subtitle={t.directory.subtitle}
        backgroundImages={[
          "/images/hero/istanbul-skyline.jpg",
          "/images/hero/slider-5.jpg",
        ]}
      />

      <section className="py-12 sm:py-16 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {showTeaser && (
            <TeaserUpgradeBanner
              routePath="/directory"
              titleEn={`Directory Preview — Showing ${members.length} of ${totalCount || members.length} Verified Members`}
              titleTr={`Rehber Önizlemesi — Doğrulanmış ${totalCount || members.length} Üyeden ${members.length} Tanesi Gösteriliyor`}
              descriptionEn="Sign in as an active QTCCI member to browse the full member directory and direct company website & LinkedIn links."
              descriptionTr="Tüm üye rehberine ve doğrudan şirket web sitesi / LinkedIn bağlantılarına erişmek için aktif QTCCI üyesi olarak giriş yapın."
            />
          )}

          {/* Search & Filter Bar */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.directory.searchPlaceholder}
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]"
              />
            </div>

            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
            >
              <option value="">{t.directory.allIndustries}</option>
              {industries.map((ind) => (
                <option key={ind} value={ind}>
                  {ind}
                </option>
              ))}
            </select>

            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
            >
              <option value="">{t.directory.allCountries}</option>
              {countries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              value={tier}
              onChange={(e) => setTier(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
            >
              <option value="">{t.directory.allTiers}</option>
              <option value="CORPORATE">CORPORATE</option>
              <option value="INDIVIDUAL">INDIVIDUAL</option>
              <option value="STUDENT">STUDENT</option>
            </select>
          </div>

          {/* Results Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-64 rounded-2xl bg-slate-200/70 animate-pulse"
                />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500">
              {isTr
                ? "Filtre kriterlerinize uyan doğrulanmış üye bulunamadı."
                : "No verified members matched your filter criteria."}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filtered.map((m) => {
                const isHighlighted =
                  highlightMember && m.memberNumber === highlightMember;
                return (
                  <div
                    key={m.id}
                    className={`rounded-2xl bg-white border p-6 shadow-xs flex flex-col justify-between transition ${
                      isHighlighted
                        ? "border-[#C8102E] ring-2 ring-[#C8102E]/25"
                        : "border-slate-200 hover:shadow-md"
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          {m.avatarUrl ? (
                            <img
                              src={m.avatarUrl}
                              alt={m.fullName}
                              className="w-12 h-12 rounded-full object-cover object-top border border-slate-200"
                            />
                          ) : (
                            <div className="w-12 h-12 rounded-full bg-[#0B1F3A] text-[#F3E8CE] flex items-center justify-center font-serif-display font-bold text-lg">
                              {m.fullName.charAt(0)}
                            </div>
                          )}
                          <div>
                            <h2 className="font-serif-display text-xl font-bold text-[#0B1F3A]">
                              {m.companyName || m.fullName}
                            </h2>
                            <p className="text-xs text-slate-500">
                              {m.fullName}
                              {m.position ? ` · ${m.position}` : ""}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-semibold">
                          <BadgeCheck className="w-3.5 h-3.5" />
                          {t.directory.verifiedBadge}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#F3E8CE] text-[#0B1F3A] text-[11px] font-semibold">
                          {m.membershipTier}
                        </span>
                        {m.memberNumber && (
                          <span className="font-mono-data text-[11px] text-slate-400">
                            {m.memberNumber}
                          </span>
                        )}
                      </div>

                      {m.industry && (
                        <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-[#C8102E]">
                          <Building2 className="w-3.5 h-3.5" />
                          {m.industry}
                        </div>
                      )}

                      {m.bio && (
                        <p className="mt-2.5 text-xs text-slate-600 leading-relaxed line-clamp-3">
                          {m.bio}
                        </p>
                      )}

                      {m.tradeFocus && (
                        <div className="mt-3 text-[11px] font-medium text-[#0B1F3A] bg-[#FAF9F6] border border-slate-200 rounded-lg px-2.5 py-1.5">
                          {m.tradeFocus}
                        </div>
                      )}
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#C89B3C]" />
                        {[m.city, m.country].filter(Boolean).join(", ")}
                      </span>
                      <div className="flex items-center gap-3">
                        {m.website && (
                          <a
                            href={m.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-semibold text-[#0B1F3A] hover:text-[#C8102E]"
                          >
                            <Globe className="w-3.5 h-3.5" />
                            Web
                          </a>
                        )}
                        {m.linkedinUrl && (
                          <a
                            href={m.linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-semibold text-[#0B1F3A] hover:text-[#C8102E]"
                          >
                            <Linkedin className="w-3.5 h-3.5" />
                            LinkedIn
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export function DirectoryClient({
  accessMode,
  isMember,
}: {
  accessMode: AccessMode;
  isMember: boolean;
}) {
  return (
    <Suspense fallback={<div className="py-20 text-center">Loading directory...</div>}>
      <DirectoryContent accessMode={accessMode} isMember={isMember} />
    </Suspense>
  );
}
