"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  FileCheck2,
  FileText,
  Gift,
  Globe,
  Lock,
  Mail,
  Phone,
  PlayCircle,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  UserPlus,
  X,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export interface VaultResourceItem {
  id: string;
  slug: string;
  titleEn: string;
  titleTr: string;
  category: string;
  seminarTrack: string | null;
  speakerName: string | null;
  durationLabel: string | null;
  summaryEn: string;
  summaryTr: string;
  keyTakeawaysEn: string | null;
  keyTakeawaysTr: string | null;
  slidesUrl: string | null;
  recordingUrl: string | null;
  publishedAt: string;
  featured: boolean;
}

export interface VettedAdvisorItem {
  id: string;
  slug: string;
  fullName: string;
  firmName: string;
  specialty: string;
  languages: string;
  city: string;
  bioEn: string;
  bioTr: string;
  memberBenefitEn: string;
  memberBenefitTr: string;
  contactEmail: string;
  contactPhone: string | null;
  website: string | null;
}

export interface MemberPerkItem {
  id: string;
  slug: string;
  partnerName: string;
  category: string;
  titleEn: string;
  titleTr: string;
  discountBadge: string;
  descriptionEn: string;
  descriptionTr: string;
  redemptionCode: string;
  redemptionUrl: string | null;
  validUntil: string | null;
}

export interface SupportRequestItem {
  id: string;
  requestType: string;
  subject: string;
  travelerName: string | null;
  passportNumberLast4: string | null;
  travelDates: string | null;
  destinationCity: string | null;
  counterpartyOrg: string | null;
  details: string;
  urgency: string;
  status: string;
  adminResponse: string | null;
  referenceCode: string;
  createdAt: string;
}

type VaultSubTab = "resources" | "advisors" | "perks" | "support";

const RESOURCE_CATEGORIES = [
  { id: "ALL", en: "All Resources", tr: "Tüm Kaynaklar" },
  { id: "SEMINAR_SLIDES", en: "Seminar Slides", tr: "Seminer Sunumları" },
  { id: "VIDEO_RECORDING", en: "Recordings", tr: "Video Kayıtları" },
  { id: "MARKET_BRIEF", en: "Market Briefs & Templates", tr: "Pazar Notları ve Şablonlar" },
];

const ADVISOR_SPECIALTIES = [
  { id: "ALL", en: "All Specialists", tr: "Tüm Uzmanlar" },
  { id: "LEGAL_MIGRATION", en: "Legal & Migration", tr: "Hukuk & Göçmenlik" },
  { id: "TAX_ACCOUNTING", en: "Tax & DTA", tr: "Vergi & ÇVÖA" },
  { id: "CUSTOMS_FREIGHT", en: "Customs & Freight", tr: "Gümrük & Lojistik" },
  { id: "GRANT_ADVISORY", en: "Grants & TIQ", tr: "Hibe & TIQ" },
  { id: "TECH_CYBER", en: "Cyber & ISO27001", tr: "Siber & ISO27001" },
];

const PERK_CATEGORIES = [
  { id: "ALL", en: "All Perks", tr: "Tüm Avantajlar" },
  { id: "LEGAL_TAX", en: "Legal & Tax", tr: "Hukuk & Vergi" },
  { id: "TECH_CLOUD", en: "Tech & Cyber", tr: "Teknoloji & Siber" },
  { id: "TRAVEL_LOGISTICS", en: "Customs & Freight", tr: "Gümrük & Kargo" },
  { id: "EVENTS_WORKSPACE", en: "Boardrooms", tr: "Toplantı Salonları" },
  { id: "TRANSLATION", en: "Translation", tr: "Çeviri" },
  { id: "DELEGATIONS", en: "Delegations", tr: "Heyetler" },
];

export function MembersVaultTab({
  isActive,
  membershipStatus,
}: {
  isActive: boolean;
  membershipStatus: string;
}) {
  const { lang } = useLanguage();
  const isTr = lang === "tr";

  const [subTab, setSubTab] = useState<VaultSubTab>("resources");
  const [loading, setLoading] = useState(true);
  const [resources, setResources] = useState<VaultResourceItem[]>([]);
  const [advisors, setAdvisors] = useState<VettedAdvisorItem[]>([]);
  const [perks, setPerks] = useState<MemberPerkItem[]>([]);
  const [supportRequests, setSupportRequests] = useState<SupportRequestItem[]>([]);

  // Filter states
  const [resCategory, setResCategory] = useState("ALL");
  const [resSearch, setResSearch] = useState("");
  const [activeBrief, setActiveBrief] = useState<VaultResourceItem | null>(null);
  const [advisorFilter, setAdvisorFilter] = useState("ALL");
  const [perkFilter, setPerkFilter] = useState("ALL");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Support Request form state
  const [requestType, setRequestType] = useState("VISA_INVITATION_LETTER");
  const [subject, setSubject] = useState("");
  const [travelerName, setTravelerName] = useState("");
  const [passportNumberLast4, setPassportNumberLast4] = useState("");
  const [travelDates, setTravelDates] = useState("");
  const [destinationCity, setDestinationCity] = useState("");
  const [counterpartyOrg, setCounterpartyOrg] = useState("");
  const [details, setDetails] = useState("");
  const [urgency, setUrgency] = useState<"STANDARD" | "URGENT">("STANDARD");
  const [submitting, setSubmitting] = useState(false);
  const [supportFeedback, setSupportFeedback] = useState<{
    type: "ok" | "err";
    msg: string;
  } | null>(null);

  const loadVault = useCallback(async () => {
    if (!isActive) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/portal/vault", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setResources(data.resources ?? []);
        setAdvisors(data.advisors ?? []);
        setPerks(data.perks ?? []);
        setSupportRequests(data.supportRequests ?? []);
      }
    } finally {
      setLoading(false);
    }
  }, [isActive]);

  useEffect(() => {
    loadVault();
  }, [loadVault]);

  const filteredResources = useMemo(() => {
    const q = resSearch.trim().toLowerCase();
    return resources.filter((r) => {
      if (resCategory !== "ALL") {
        if (resCategory === "MARKET_BRIEF") {
          if (r.category !== "MARKET_BRIEF" && r.category !== "TEMPLATE") return false;
        } else if (r.category !== resCategory) {
          return false;
        }
      }
      if (!q) return true;
      return [
        r.titleEn,
        r.titleTr,
        r.speakerName,
        r.seminarTrack,
        r.summaryEn,
        r.summaryTr,
      ]
        .filter(Boolean)
        .some((v) => v!.toLowerCase().includes(q));
    });
  }, [resources, resCategory, resSearch]);

  const filteredAdvisors = useMemo(
    () =>
      advisors.filter(
        (a) => advisorFilter === "ALL" || a.specialty === advisorFilter
      ),
    [advisors, advisorFilter]
  );

  const filteredPerks = useMemo(
    () => perks.filter((p) => perkFilter === "ALL" || p.category === perkFilter),
    [perks, perkFilter]
  );

  function copyPerkCode(code: string) {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(code);
    setTimeout(() => {
      setCopiedCode((prev) => (prev === code ? null : prev));
    }, 2200);
  }

  function requestWarmIntro(advisor: VettedAdvisorItem) {
    setRequestType("B2B_INTRO");
    setCounterpartyOrg(advisor.firmName);
    setSubject(
      isTr
        ? `Danışman Yönlendirmesi: ${advisor.fullName} (${advisor.firmName})`
        : `Warm Advisor Introduction: ${advisor.fullName} (${advisor.firmName})`
    );
    setDetails(
      isTr
        ? `Merhaba QTCCI Sekreterliği, ${advisor.firmName} firmasından ${advisor.fullName} ile ilk üye danışmanlığı görüşmesi için sıcak yönlendirme talep ediyorum.`
        : `Hello QTCCI Secretariat, please arrange a warm member introduction with ${advisor.fullName} at ${advisor.firmName} regarding our Queensland–Türkiye business plans.`
    );
    setSupportFeedback(null);
    setSubTab("support");
  }

  async function submitSupportRequest(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setSupportFeedback(null);

    try {
      const res = await fetch("/api/portal/support-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestType,
          subject,
          travelerName: travelerName || null,
          passportNumberLast4: passportNumberLast4 || null,
          travelDates: travelDates || null,
          destinationCity: destinationCity || null,
          counterpartyOrg: counterpartyOrg || null,
          details,
          urgency,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSupportFeedback({
          type: "err",
          msg: data.error || "Failed to submit support request.",
        });
      } else {
        setSupportFeedback({
          type: "ok",
          msg: isTr
            ? `Talebiniz alındı! Referans Kodu: ${data.supportRequest.referenceCode}`
            : `Request logged cleanly! Reference Code: ${data.supportRequest.referenceCode}`,
        });
        setSubject("");
        setTravelerName("");
        setPassportNumberLast4("");
        setTravelDates("");
        setDestinationCity("");
        setCounterpartyOrg("");
        setDetails("");
        setUrgency("STANDARD");
        loadVault();
      }
    } catch {
      setSupportFeedback({
        type: "err",
        msg: "Network error submitting request.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  if (!isActive) {
    return (
      <div className="rounded-2xl bg-[#0B1F3A] text-white border border-[#C89B3C]/50 p-8 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C89B3C]/20 border border-[#C89B3C]/40 text-xs font-bold text-[#F3E8CE]">
          <Lock className="w-3.5 h-3.5 text-[#C89B3C]" />
          {isTr ? "Aktif QTCCI Üyeliği Gerekli" : "Active QTCCI Membership Required"}
        </div>
        <h2 className="font-serif-display text-3xl font-bold">
          {isTr ? "QTCCI Üyelere Özel Kasa Kilitli" : "QTCCI Members-Only Vault"}
        </h2>
        <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
          {isTr
            ? `Hesap durumunuz şu anda "${membershipStatus}" olarak görünüyor. Yönetim Kurulu üyeliğinizi AKTİF duruma getirdiğinde; seminer sunumları, onaylı danışman paneli, üye indirim kodları ve vize/destek mektubu masası otomatik açılacaktır.`
            : `Your membership status is currently "${membershipStatus}". Once the QTCCI Board activates your membership, you gain instant access to seminar slides & recordings, our vetted advisor panel, member-to-member perks, and the Chamber Visa/Support Desk.`}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#0B1F3A] via-[#132B4C] to-[#0B1F3A] text-white border border-[#C89B3C]/50 p-6 sm:p-8 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#C89B3C]">
              <Sparkles className="w-3.5 h-3.5" />
              {isTr
                ? "Aktif Üye Ayrıcalıkları · QTCCI Özel Kasası"
                : "Verified Member Benefit · QTCCI Executive Vault"}
            </div>
            <h2 className="mt-1 font-serif-display text-3xl font-bold text-white">
              {isTr
                ? "Üyelere Özel Bilgi Kasası ve Destek Masası"
                : "Members-Only Intelligence Vault & Support Desk"}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-300 max-w-2xl">
              {isTr
                ? "Seminer sunumlarına, onaylı danışman paneline, üye indirim kodlarına ve vize/ticaret destek taleplerine tek merkezden erişin."
                : "Access executive seminar decks & recordings, bilingual vetted corridor advisors, redeemable member perks, and priority Chamber letter requests."}
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center shrink-0">
            {[
              { val: resources.length, label: isTr ? "Kaynak" : "Briefings" },
              { val: advisors.length, label: isTr ? "Danışman" : "Advisors" },
              { val: perks.length, label: isTr ? "Avantaj" : "Perks" },
              { val: supportRequests.length, label: isTr ? "Taleplerim" : "Requests" },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-xl bg-white/10 border border-white/15 px-3.5 py-2"
              >
                <div className="font-mono-data text-lg font-bold text-[#F3E8CE]">
                  {s.val}
                </div>
                <div className="text-[10px] uppercase tracking-wider text-slate-300">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Vault Sub-Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          {
            id: "resources",
            en: "Seminar Slides & Recordings",
            tr: "Sunumlar ve Kayıtlar",
            icon: BookOpen,
          },
          {
            id: "advisors",
            en: "Vetted Advisor Panel",
            tr: "Onaylı Danışman Paneli",
            icon: ShieldCheck,
          },
          {
            id: "perks",
            en: "Member-to-Member Perks",
            tr: "Üye Avantajları ve İndirimler",
            icon: Gift,
          },
          {
            id: "support",
            en: "Chamber Support & Visa Desk",
            tr: "Oda Destek ve Vize Mektubu Masası",
            icon: FileCheck2,
          },
        ].map((item) => {
          const Icon = item.icon;
          const active = subTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSubTab(item.id as VaultSubTab)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                active
                  ? "bg-[#C8102E] text-white shadow-sm"
                  : "bg-white border border-slate-200 text-[#0B1F3A] hover:bg-slate-50"
              }`}
            >
              <Icon className={`w-4 h-4 ${active ? "text-white" : "text-[#C89B3C]"}`} />
              {isTr ? item.tr : item.en}
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-44 rounded-2xl bg-slate-200/70 animate-pulse" />
          ))}
        </div>
      ) : (
        <>
          {/* SUB-TAB 1: SEMINAR SLIDES & RECORDINGS */}
          {subTab === "resources" && (
            <div className="space-y-5">
              <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {RESOURCE_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setResCategory(cat.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                        resCategory === cat.id
                          ? "bg-[#0B1F3A] text-white"
                          : "bg-[#FAF9F6] border border-slate-200 text-slate-700"
                      }`}
                    >
                      {isTr ? cat.tr : cat.en}
                    </button>
                  ))}
                </div>
                <div className="relative min-w-[230px]">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={resSearch}
                    onChange={(e) => setResSearch(e.target.value)}
                    placeholder={isTr ? "Sunum veya konu ara..." : "Search decks, speakers..."}
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredResources.map((r) => (
                  <div
                    key={r.id}
                    className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs flex flex-col justify-between hover:shadow-md transition"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F3E8CE] text-[#0B1F3A] text-[11px] font-bold">
                          {r.category === "VIDEO_RECORDING" ? (
                            <PlayCircle className="w-3.5 h-3.5 text-[#C8102E]" />
                          ) : (
                            <FileText className="w-3.5 h-3.5 text-[#C89B3C]" />
                          )}
                          {r.category.replace("_", " ")}
                        </span>
                        {r.durationLabel && (
                          <span className="font-mono-data text-[11px] text-slate-500">
                            {r.durationLabel}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 font-serif-display text-2xl font-bold text-[#0B1F3A] leading-snug">
                        {isTr ? r.titleTr : r.titleEn}
                      </h3>
                      {r.speakerName && (
                        <div className="mt-1 text-xs font-semibold text-[#C8102E]">
                          {r.speakerName}
                          {r.seminarTrack ? ` · ${r.seminarTrack}` : ""}
                        </div>
                      )}
                      <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                        {isTr ? r.summaryTr : r.summaryEn}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveBrief(r)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B1F3A] hover:bg-[#132B4C] text-white text-xs font-semibold cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-[#C89B3C]" />
                        {isTr ? "Yönetici Özetini Aç" : "Open Executive Brief"}
                      </button>
                      {r.slidesUrl && (
                        <a
                          href={r.slidesUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50"
                        >
                          Slides <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {r.recordingUrl && (
                        <a
                          href={r.recordingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-[#C8102E]"
                        >
                          Watch Recording <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SUB-TAB 2: VETTED ADVISOR PANEL */}
          {subTab === "advisors" && (
            <div className="space-y-5">
              <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap gap-2">
                {ADVISOR_SPECIALTIES.map((sp) => (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => setAdvisorFilter(sp.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      advisorFilter === sp.id
                        ? "bg-[#0B1F3A] text-white"
                        : "bg-[#FAF9F6] border border-slate-200 text-slate-700"
                    }`}
                  >
                    {isTr ? sp.tr : sp.en}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredAdvisors.map((adv) => (
                  <div
                    key={adv.id}
                    className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#0B1F3A] text-[#F3E8CE] text-[11px] font-bold">
                          {adv.specialty.replace("_", " & ")}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold">
                          {adv.languages} · {adv.city}
                        </span>
                      </div>

                      <h3 className="mt-3 font-serif-display text-2xl font-bold text-[#0B1F3A]">
                        {adv.fullName}
                      </h3>
                      <div className="text-xs font-semibold text-[#C8102E]">
                        {adv.firmName}
                      </div>

                      <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {isTr ? adv.bioTr : adv.bioEn}
                      </p>

                      <div className="mt-3 rounded-xl bg-[#F3E8CE]/45 border border-[#C89B3C]/40 p-3 text-xs text-[#0B1F3A]">
                        <span className="font-bold block text-[11px] uppercase tracking-wider text-[#9E0B23] mb-0.5">
                          {isTr ? "Üyelere Özel Ayrıcalık" : "QTCCI Member Benefit"}
                        </span>
                        {isTr ? adv.memberBenefitTr : adv.memberBenefitEn}
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <a
                          href={`mailto:${adv.contactEmail}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#0B1F3A] font-semibold"
                        >
                          <Mail className="w-3.5 h-3.5" /> Email
                        </a>
                        {adv.contactPhone && (
                          <a
                            href={`tel:${adv.contactPhone}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#0B1F3A] font-semibold"
                          >
                            <Phone className="w-3.5 h-3.5" /> {adv.contactPhone}
                          </a>
                        )}
                        {adv.website && (
                          <a
                            href={adv.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#0B1F3A] font-semibold"
                          >
                            <Globe className="w-3.5 h-3.5" /> Web
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => requestWarmIntro(adv)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#C8102E] hover:bg-[#9E0B23] text-white text-xs font-semibold cursor-pointer"
                      >
                        <UserPlus className="w-3.5 h-3.5" />
                        {isTr ? "Oda Tanıştırması İste" : "Request Warm Chamber Intro"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SUB-TAB 3: MEMBER-TO-MEMBER PERKS */}
          {subTab === "perks" && (
            <div className="space-y-5">
              <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap gap-2">
                {PERK_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setPerkFilter(cat.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      perkFilter === cat.id
                        ? "bg-[#0B1F3A] text-white"
                        : "bg-[#FAF9F6] border border-slate-200 text-slate-700"
                    }`}
                  >
                    {isTr ? cat.tr : cat.en}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredPerks.map((perk) => (
                  <div
                    key={perk.id}
                    className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2.5 py-1 rounded-full bg-[#C89B3C] text-[#0B1F3A] text-[11px] font-bold">
                          {perk.discountBadge}
                        </span>
                        {perk.validUntil && (
                          <span className="text-[11px] font-mono-data text-slate-400">
                            {isTr ? "Son: " : "Valid: "}
                            {perk.validUntil}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 font-serif-display text-xl font-bold text-[#0B1F3A] leading-snug">
                        {isTr ? perk.titleTr : perk.titleEn}
                      </h3>
                      <div className="mt-1 text-xs font-semibold text-[#C8102E]">
                        {perk.partnerName}
                      </div>
                      <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">
                        {isTr ? perk.descriptionTr : perk.descriptionEn}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 space-y-2.5">
                      <div className="flex items-center justify-between gap-2 rounded-xl bg-[#FAF9F6] border border-dashed border-[#C89B3C] px-3 py-2">
                        <span className="font-mono-data text-xs font-bold text-[#0B1F3A]">
                          {perk.redemptionCode}
                        </span>
                        <button
                          type="button"
                          onClick={() => copyPerkCode(perk.redemptionCode)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0B1F3A] text-white text-[11px] font-semibold cursor-pointer"
                        >
                          {copiedCode === perk.redemptionCode ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-400" />
                              {isTr ? "Kopyalandı!" : "Copied!"}
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3 text-[#C89B3C]" />
                              {isTr ? "Kodu Kopyala" : "Copy Code"}
                            </>
                          )}
                        </button>
                      </div>
                      {perk.redemptionUrl && (
                        <a
                          href={perk.redemptionUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B1F3A] hover:text-[#C8102E]"
                        >
                          {isTr ? "Avantajı Kullan" : "Redeem Offer"}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SUB-TAB 4: CHAMBER SUPPORT & VISA LETTER DESK */}
          {subTab === "support" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <form
                onSubmit={submitSupportRequest}
                className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 space-y-4 shadow-xs"
              >
                <div>
                  <h3 className="font-serif-display text-2xl font-bold text-[#0B1F3A]">
                    {isTr
                      ? "Yeni Oda Destek / Vize Mektubu Talebi"
                      : "Submit Chamber Support or Visa Letter Request"}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    {isTr
                      ? "Vize davet mektupları, menşe/ticaret referansları, heyet yazıları ve sıcak B2B tanıştırmaları buradan yönetilir."
                      : "Request official QTCCI business visa invitation letters, delegation credentials, Certificate of Origin support, or warm B2B introductions."}
                  </p>
                </div>

                {supportFeedback && (
                  <div
                    className={`rounded-xl px-4 py-3 text-xs sm:text-sm font-medium ${
                      supportFeedback.type === "ok"
                        ? "bg-emerald-50 border border-emerald-200 text-emerald-800"
                        : "bg-red-50 border border-red-200 text-red-700"
                    }`}
                  >
                    {supportFeedback.msg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      {isTr ? "Talep Türü *" : "Request Type *"}
                    </label>
                    <select
                      value={requestType}
                      onChange={(e) => setRequestType(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
                    >
                      <option value="VISA_INVITATION_LETTER">
                        {isTr
                          ? "İş Vizesi Davet Mektubu"
                          : "Business Visa Invitation Letter"}
                      </option>
                      <option value="DELEGATION_LETTER">
                        {isTr ? "Ticaret Heyeti Resmi Yazısı" : "Trade Delegation Support Letter"}
                      </option>
                      <option value="CERTIFICATE_OF_ORIGIN_ASSIST">
                        {isTr
                          ? "Menşe Şahadetnamesi / İhracat Desteği"
                          : "Certificate of Origin / Export Assist"}
                      </option>
                      <option value="B2B_INTRO">
                        {isTr
                          ? "Onaylı Danışman / B2B Tanıştırma"
                          : "Warm B2B / Advisor Introduction"}
                      </option>
                      <option value="GENERAL_SUPPORT">
                        {isTr ? "Genel Oda Üye Desteği" : "General Chamber Support"}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      {isTr ? "Öncelik Durumu" : "Urgency"}
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {(["STANDARD", "URGENT"] as const).map((u) => (
                        <button
                          key={u}
                          type="button"
                          onClick={() => setUrgency(u)}
                          className={`py-2.5 rounded-xl text-xs font-bold border cursor-pointer ${
                            urgency === u
                              ? u === "URGENT"
                                ? "bg-[#C8102E] border-[#C8102E] text-white"
                                : "bg-[#0B1F3A] border-[#0B1F3A] text-white"
                              : "bg-white border-slate-300 text-slate-600"
                          }`}
                        >
                          {u}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    {isTr ? "Konu Başlığı *" : "Subject *"}
                  </label>
                  <input
                    type="text"
                    required
                    minLength={4}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={
                      isTr
                        ? "Örn. İstanbul Fuarı için İş Vizesi Destek Mektubu"
                        : "e.g. Invitation Letter for Brisbane Business Delegation"
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                {(requestType === "VISA_INVITATION_LETTER" ||
                  requestType === "DELEGATION_LETTER") && (
                  <div className="rounded-xl bg-[#FAF9F6] border border-slate-200 p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        {isTr ? "Yolcu / Yönetici Adı" : "Traveler Full Name"}
                      </label>
                      <input
                        type="text"
                        value={travelerName}
                        onChange={(e) => setTravelerName(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        {isTr
                          ? "Pasaport Son 4 Hane (Tam numara girmeyin)"
                          : "Passport Last 4 Chars (Privacy Protected)"}
                      </label>
                      <input
                        type="text"
                        maxLength={4}
                        value={passportNumberLast4}
                        onChange={(e) => setPassportNumberLast4(e.target.value)}
                        placeholder="e.g. 4829"
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm bg-white font-mono-data"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        {isTr ? "Seyahat Tarihleri" : "Travel Dates"}
                      </label>
                      <input
                        type="text"
                        value={travelDates}
                        onChange={(e) => setTravelDates(e.target.value)}
                        placeholder="10–18 Oct 2027"
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        {isTr ? "Varış Şehri" : "Destination City"}
                      </label>
                      <input
                        type="text"
                        value={destinationCity}
                        onChange={(e) => setDestinationCity(e.target.value)}
                        placeholder="Brisbane / Istanbul / Ankara"
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm bg-white"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    {isTr
                      ? "Muhatap Kurum / Firma (Opsiyonel)"
                      : "Counterparty Organization / Firm (Optional)"}
                  </label>
                  <input
                    type="text"
                    value={counterpartyOrg}
                    onChange={(e) => setCounterpartyOrg(e.target.value)}
                    placeholder="e.g. Consular Section / DEİK / Partner Company"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    {isTr ? "Talep Detayları *" : "Commercial / Supporting Details *"}
                  </label>
                  <textarea
                    required
                    minLength={10}
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder={
                      isTr
                        ? "Seyahat amacını, toplantı detaylarını veya ihtiyacınız olan desteği yazın..."
                        : "Provide meeting purpose, commercial objectives, and any embassy/counterparty requirements..."
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#C8102E] hover:bg-[#9E0B23] text-white text-sm font-semibold cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  {submitting
                    ? isTr
                      ? "Gönderiliyor..."
                      : "Submitting..."
                    : isTr
                    ? "Destek Talebi Gönder"
                    : "Submit Support Request"}
                </button>
              </form>

              {/* My Support Requests */}
              <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-xs">
                <h3 className="font-serif-display text-2xl font-bold text-[#0B1F3A]">
                  {isTr ? "Taleplerim ve Durumları" : "My Requests & Status"}
                </h3>
                {supportRequests.length === 0 ? (
                  <p className="text-xs sm:text-sm text-slate-500">
                    {isTr
                      ? "Henüz oluşturulmuş bir destek veya vize mektubu talebiniz yok."
                      : "You have not submitted any Chamber support or visa letter requests yet."}
                  </p>
                ) : (
                  <div className="space-y-3">
                    {supportRequests.map((sr) => (
                      <div
                        key={sr.id}
                        className="rounded-xl border border-slate-200 p-4 space-y-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono-data text-[11px] font-bold text-[#0B1F3A]">
                            {sr.referenceCode}
                          </span>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              sr.status === "ISSUED"
                                ? "bg-emerald-100 text-emerald-800"
                                : sr.status === "DECLINED"
                                ? "bg-red-100 text-red-700"
                                : sr.status === "IN_REVIEW"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {sr.status}
                          </span>
                        </div>
                        <div className="text-sm font-bold text-[#0B1F3A]">
                          {sr.subject}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {sr.requestType.replace(/_/g, " ")} · {sr.urgency} ·{" "}
                          {new Date(sr.createdAt).toLocaleDateString("en-AU")}
                        </div>
                        {sr.adminResponse && (
                          <div className="rounded-lg bg-[#FAF9F6] border border-slate-200 p-2.5 text-xs text-slate-700">
                            <span className="font-bold text-[#C8102E] block text-[10px] uppercase">
                              {isTr ? "Sekreterlik Yanıtı" : "Secretariat Response"}
                            </span>
                            {sr.adminResponse}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </>
      )}

      {/* Executive Brief Modal */}
      {activeBrief && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#C8102E]">
                  {activeBrief.category.replace("_", " ")}
                  {activeBrief.durationLabel ? ` · ${activeBrief.durationLabel}` : ""}
                </div>
                <h3 className="mt-1 font-serif-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                  {isTr ? activeBrief.titleTr : activeBrief.titleEn}
                </h3>
                {activeBrief.speakerName && (
                  <p className="text-xs text-slate-500 mt-1">
                    {activeBrief.speakerName}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setActiveBrief(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              {isTr ? activeBrief.summaryTr : activeBrief.summaryEn}
            </p>

            {(activeBrief.keyTakeawaysEn || activeBrief.keyTakeawaysTr) && (
              <div className="rounded-xl bg-[#FAF9F6] border border-[#C89B3C]/40 p-5 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                  {isTr ? "Öne Çıkan Çıkarımlar ve Eylem Adımları" : "Key Takeaways & Action Steps"}
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700 list-disc pl-5">
                  {(isTr
                    ? activeBrief.keyTakeawaysTr || activeBrief.keyTakeawaysEn || ""
                    : activeBrief.keyTakeawaysEn || activeBrief.keyTakeawaysTr || ""
                  )
                    .split("\n")
                    .filter(Boolean)
                    .map((line, idx) => (
                      <li key={idx}>{line}</li>
                    ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
              {activeBrief.slidesUrl && (
                <a
                  href={activeBrief.slidesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B1F3A] text-white text-xs font-semibold"
                >
                  Open Slides <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {activeBrief.recordingUrl && (
                <a
                  href={activeBrief.recordingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C8102E] text-white text-xs font-semibold"
                >
                  Watch Recording <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              <button
                type="button"
                onClick={() => setActiveBrief(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                {isTr ? "Kapat" : "Close"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
