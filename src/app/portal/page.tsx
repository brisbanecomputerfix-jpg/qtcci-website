"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  BadgeCheck,
  Calendar,
  CreditCard,
  Handshake,
  Printer,
  Save,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { MembersVaultTab } from "@/components/MembersVaultTab";

interface PortalRsvp {
  id: string;
  seminarId: string;
  seminar: {
    id: string;
    titleEn: string;
    location: string;
    startsAt: string;
    category: string;
  };
}

interface PortalTrade {
  id: string;
  title: string;
  type: string;
  sector: string;
  status: string;
  createdAt: string;
}

type PortalTab = "card" | "vault" | "profile" | "seminars" | "trades";

function PortalContent() {
  const { user, loading: authLoading, refresh } = useAuth();
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab");

  const [tab, setTab] = useState<PortalTab>(
    initialTab === "vault" ||
      initialTab === "profile" ||
      initialTab === "seminars" ||
      initialTab === "trades" ||
      initialTab === "card"
      ? initialTab
      : "card"
  );
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [verifyUrl, setVerifyUrl] = useState<string>("");
  const [rsvps, setRsvps] = useState<PortalRsvp[]>([]);
  const [tradePosts, setTradePosts] = useState<PortalTrade[]>([]);

  // Profile form state
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [position, setPosition] = useState("");
  const [industry, setIndustry] = useState("");
  const [tradeFocus, setTradeFocus] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [bio, setBio] = useState("");
  const [website, setWebsite] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [isDirectoryPublic, setIsDirectoryPublic] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState<string | null>(null);

  useEffect(() => {
    if (
      initialTab === "vault" ||
      initialTab === "profile" ||
      initialTab === "seminars" ||
      initialTab === "trades" ||
      initialTab === "card"
    ) {
      setTab(initialTab);
    }
  }, [initialTab]);

  const loadPortalData = useCallback(async () => {
    const [profRes, qrRes] = await Promise.all([
      fetch("/api/member/profile", { cache: "no-store" }),
      fetch("/api/member/card-qr", { cache: "no-store" }),
    ]);

    if (profRes.ok) {
      const data = await profRes.json();
      const u = data.user;
      setFullName(u.fullName || "");
      setCompanyName(u.companyName || "");
      setPosition(u.position || "");
      setIndustry(u.industry || "");
      setTradeFocus(u.tradeFocus || "");
      setCity(u.city || "");
      setCountry(u.country || "");
      setBio(u.bio || "");
      setWebsite(u.website || "");
      setLinkedinUrl(u.linkedinUrl || "");
      setIsDirectoryPublic(Boolean(u.isDirectoryPublic));
      setRsvps(data.rsvps ?? []);
      setTradePosts(data.tradePosts ?? []);
    }

    if (qrRes.ok) {
      const qData = await qrRes.json();
      setQrDataUrl(qData.dataUrl);
      setVerifyUrl(qData.verifyUrl);
    }
  }, []);

  useEffect(() => {
    if (user) {
      loadPortalData();
    }
  }, [user, loadPortalData]);

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaveMsg(null);
    const res = await fetch("/api/member/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName,
        companyName: companyName || null,
        position: position || null,
        industry: industry || null,
        tradeFocus: tradeFocus || null,
        city: city || null,
        country: country || null,
        bio: bio || null,
        website: website || null,
        linkedinUrl: linkedinUrl || null,
        isDirectoryPublic,
      }),
    });
    setSaving(false);
    if (res.ok) {
      setSaveMsg("Profile updated and synced with the Member Directory.");
      refresh();
    } else {
      setSaveMsg("Failed to save profile.");
    }
  }

  async function cancelRsvp(seminarId: string) {
    await fetch(`/api/seminars/${seminarId}/rsvp`, { method: "DELETE" });
    loadPortalData();
  }

  async function toggleTradeStatus(id: string, current: string) {
    const nextStatus = current === "OPEN" ? "CLOSED" : "OPEN";
    await fetch(`/api/trade-board/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    loadPortalData();
  }

  if (authLoading) {
    return <div className="py-24 text-center text-slate-500">Loading portal...</div>;
  }

  if (!user) {
    return (
      <section className="py-24 bg-[#FAF9F6] text-center px-4">
        <div className="max-w-md mx-auto bg-white rounded-2xl border border-slate-200 p-8 shadow-xs">
          <h1 className="font-serif-display text-3xl font-bold text-[#0B1F3A]">
            Member Portal
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Please sign in to access your Digital Member Card, Members-Only Vault, directory profile, and seminar RSVPs.
          </p>
          <Link
            href="/login?next=/portal"
            className="mt-6 inline-block px-6 py-3 rounded-xl bg-[#0B1F3A] text-white text-sm font-semibold"
          >
            Sign In to Portal →
          </Link>
        </div>
      </section>
    );
  }

  const isActive = user.role === "ADMIN" || user.membershipStatus === "ACTIVE";

  return (
    <div className="py-10 sm:py-14 bg-[#FAF9F6] min-h-[80vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="no-print flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#C8102E]">
              QTCCI Member Portal
            </p>
            <h1 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#0B1F3A]">
              Welcome, {user.fullName}
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold ${
                user.membershipStatus === "ACTIVE"
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-amber-100 text-amber-800"
              }`}
            >
              Status: {user.membershipStatus}
            </span>
            <span className="px-3 py-1 rounded-full bg-[#0B1F3A] text-[#F3E8CE] text-xs font-bold">
              {user.membershipTier}
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div className="no-print flex flex-wrap gap-2 border-b border-slate-200 pb-3">
          {[
            { id: "card", label: "Digital Member Card", icon: CreditCard },
            {
              id: "vault",
              label: "Members-Only Vault",
              icon: Sparkles,
              highlight: true,
            },
            { id: "profile", label: "Directory Profile", icon: UserCheck },
            { id: "seminars", label: `My Seminars (${rsvps.length})`, icon: Calendar },
            { id: "trades", label: `My Trade Posts (${tradePosts.length})`, icon: Handshake },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as PortalTab)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  active
                    ? "bg-[#0B1F3A] text-white"
                    : item.highlight
                    ? "bg-[#F3E8CE] border border-[#C89B3C] text-[#0B1F3A] hover:bg-[#ebd9ad]"
                    : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
                }`}
              >
                <Icon className="w-4 h-4 text-[#C89B3C]" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Tab 1: Digital Member Card */}
        {tab === "card" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-gradient-to-br from-[#0B1F3A] via-[#132B4C] to-[#0B1F3A] text-white p-7 sm:p-9 shadow-2xl border border-[#C89B3C]/50 relative overflow-hidden">
                <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#C89B3C]/10 pointer-events-none" />
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="h-20 w-20 rounded-full bg-white overflow-hidden ring-2 ring-[#C89B3C] shadow-md shrink-0">
                      <img
                        src="/images/brand/qtcci-logo.png"
                        alt="QTCCI Crest"
                        className="h-full w-full rounded-full object-contain scale-[1.12]"
                      />
                    </div>
                    <div>
                      <div className="text-[11px] uppercase tracking-widest text-[#C89B3C] font-bold">
                        Official Chamber Credential
                      </div>
                      <div className="font-serif-display text-2xl font-bold">
                        QTCCI Member Pass
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 border border-[#C89B3C]/40 text-xs font-semibold text-[#F3E8CE]">
                    <BadgeCheck className="w-3.5 h-3.5 text-[#C89B3C]" />
                    {user.membershipStatus}
                  </span>
                </div>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 items-end">
                  <div className="sm:col-span-2 space-y-3">
                    <div>
                      <div className="text-[11px] uppercase text-slate-400">
                        Member Name
                      </div>
                      <div className="font-serif-display text-2xl font-bold text-white">
                        {user.fullName}
                      </div>
                      {user.companyName && (
                        <div className="text-sm text-amber-100">
                          {user.companyName}
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-2 border-t border-white/15 text-xs">
                      <div>
                        <div className="text-slate-400">Member ID</div>
                        <div className="font-mono-data font-bold text-sm text-[#F3E8CE]">
                          {user.memberNumber || "PENDING-REVIEW"}
                        </div>
                      </div>
                      <div>
                        <div className="text-slate-400">Category</div>
                        <div className="font-semibold text-sm">
                          {user.membershipTier}
                        </div>
                      </div>
                      <div>
                        <div className="text-slate-400">Valid Through</div>
                        <div className="font-mono-data">
                          {user.expiresAt
                            ? new Date(user.expiresAt).toLocaleDateString("en-AU")
                            : "Upon Approval"}
                        </div>
                      </div>
                      <div>
                        <div className="text-slate-400">Corridor</div>
                        <div>Queensland ⇄ Türkiye</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-center sm:items-end">
                    {qrDataUrl && (
                      <div className="bg-white p-2 rounded-xl shadow-md">
                        <img
                          src={qrDataUrl}
                          alt="Member QR Verification"
                          className="w-28 h-28"
                        />
                      </div>
                    )}
                    <span className="mt-1.5 text-[10px] text-slate-300">
                      Scan to verify membership
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="no-print lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <h2 className="font-serif-display text-2xl font-bold text-[#0B1F3A]">
                Credential Actions
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                Present this digital pass at QTCCI networking events, seminars, and bilateral delegations. Scanning the QR code links directly to your verified listing.
              </p>
              {verifyUrl && (
                <div className="rounded-xl bg-[#FAF9F6] border border-slate-200 p-3 text-[11px] font-mono-data break-all text-slate-600">
                  {verifyUrl}
                </div>
              )}
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#132B4C] cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-[#C89B3C]" />
                  Print / Save as PDF
                </button>
                <button
                  type="button"
                  onClick={() => setTab("vault")}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F3E8CE] border border-[#C89B3C] text-[#0B1F3A] text-sm font-bold hover:bg-[#ebd9ad] cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-[#C8102E]" />
                  Open Members Vault
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Members-Only Vault */}
        {tab === "vault" && (
          <MembersVaultTab
            isActive={isActive}
            membershipStatus={user.membershipStatus}
          />
        )}

        {/* Tab 3: Directory Profile */}
        {tab === "profile" && (
          <form
            onSubmit={saveProfile}
            className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5"
          >
            <h2 className="font-serif-display text-2xl font-bold text-[#0B1F3A]">
              Manage Public Directory Profile
            </h2>
            {saveMsg && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-800">
                {saveMsg}
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Company Name
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Position / Title
                </label>
                <input
                  type="text"
                  value={position}
                  onChange={(e) => setPosition(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Industry
                </label>
                <input
                  type="text"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  City
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Country
                </label>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Website URL
                </label>
                <input
                  type="url"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  LinkedIn URL
                </label>
                <input
                  type="url"
                  value={linkedinUrl}
                  onChange={(e) => setLinkedinUrl(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Trade Focus Tags
              </label>
              <input
                type="text"
                value={tradeFocus}
                onChange={(e) => setTradeFocus(e.target.value)}
                placeholder="e.g. Export to Türkiye · AgriTech · Consulting"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Business Bio
              </label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={isDirectoryPublic}
                onChange={(e) => setIsDirectoryPublic(e.target.checked)}
                className="rounded text-[#C8102E]"
              />
              Display my profile in the public QTCCI Member Directory (when Active)
            </label>

            <div>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#C8102E] hover:bg-[#9E0B23] text-white text-sm font-semibold cursor-pointer"
              >
                <Save className="w-4 h-4" />
                {saving ? "Saving..." : "Save Profile"}
              </button>
            </div>
          </form>
        )}

        {/* Tab 4: My Seminars */}
        {tab === "seminars" && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-display text-2xl font-bold text-[#0B1F3A]">
                Confirmed Seminar RSVPs
              </h2>
              <Link
                href="/seminars"
                className="text-xs font-semibold text-[#C8102E] hover:underline"
              >
                Browse Upcoming Seminars →
              </Link>
            </div>

            {rsvps.length === 0 ? (
              <p className="text-sm text-slate-500">
                You have not RSVPed to any upcoming seminars yet.
              </p>
            ) : (
              <div className="space-y-3">
                {rsvps.map((r) => (
                  <div
                    key={r.id}
                    className="rounded-xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-xs font-semibold text-[#C8102E]">
                        {r.seminar.category}
                      </div>
                      <div className="font-bold text-[#0B1F3A]">
                        {r.seminar.titleEn}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {new Date(r.seminar.startsAt).toLocaleString("en-AU", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}{" "}
                        · {r.seminar.location}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={`/api/seminars/${r.seminarId}/ics`}
                        className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-[#0B1F3A]"
                      >
                        .ICS
                      </a>
                      <button
                        type="button"
                        onClick={() => cancelRsvp(r.seminarId)}
                        className="px-3 py-1.5 rounded-lg bg-red-50 text-red-700 text-xs font-semibold cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 5: My Trade Posts */}
        {tab === "trades" && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-display text-2xl font-bold text-[#0B1F3A]">
                My Trade Board Listings
              </h2>
              <Link
                href="/trade-board"
                className="text-xs font-semibold text-[#C8102E] hover:underline"
              >
                Open Trade Board →
              </Link>
            </div>
            {tradePosts.length === 0 ? (
              <p className="text-sm text-slate-500">
                You have not posted any Trade &amp; Partnership listings yet.
              </p>
            ) : (
              <div className="space-y-3">
                {tradePosts.map((tp) => (
                  <div
                    key={tp.id}
                    className="rounded-xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-xs font-semibold text-[#C89B3C]">
                        {tp.type} · {tp.sector}
                      </div>
                      <div className="font-bold text-[#0B1F3A]">{tp.title}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleTradeStatus(tp.id, tp.status)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                        tp.status === "OPEN"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-slate-200 text-slate-700"
                      }`}
                    >
                      {tp.status} (Click to Toggle)
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function MemberPortalPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center text-slate-500">Loading portal...</div>}>
      <PortalContent />
    </Suspense>
  );
}
