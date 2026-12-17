"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Handshake,
  Lock,
  Mail,
  Plus,
  Search,
  X,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { useLanguage } from "@/components/LanguageProvider";
import { useAuth } from "@/components/AuthProvider";

interface TradeItem {
  id: string;
  title: string;
  type: string;
  sector: string;
  corridor: string;
  summary: string;
  details: string;
  contactEmail: string | null;
  createdAt: string;
  author: {
    fullName: string;
    companyName: string | null;
    city: string | null;
    country: string | null;
    memberNumber: string | null;
  };
}

const TYPE_LABELS: Record<string, string> = {
  EXPORT_TO_TR: "Export to Türkiye",
  IMPORT_FROM_TR: "Import from Türkiye",
  JOINT_VENTURE: "Joint Venture",
  INVESTMENT: "Investment",
  SERVICE_OFFER: "B2B Service",
};

const TYPE_IMAGES: Record<string, string> = {
  EXPORT_TO_TR: "/images/services/service-2.jpg",
  IMPORT_FROM_TR: "/images/services/service-5.jpg",
  JOINT_VENTURE: "/images/services/service-3.jpg",
  INVESTMENT: "/images/pillars/enhance.jpg",
  SERVICE_OFFER: "/images/pillars/guide.jpg",
};

export function TradeBoardClient() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [items, setItems] = useState<TradeItem[]>([]);
  const [canViewContact, setCanViewContact] = useState(false);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState("");
  const [q, setQ] = useState("");
  const [showPostModal, setShowPostModal] = useState(false);

  const [title, setTitle] = useState("");
  const [type, setType] = useState("JOINT_VENTURE");
  const [sector, setSector] = useState("");
  const [corridor, setCorridor] = useState("QLD ⇄ Türkiye");
  const [summary, setSummary] = useState("");
  const [details, setDetails] = useState("");
  const [postError, setPostError] = useState<string | null>(null);
  const [posting, setPosting] = useState(false);

  const loadBoard = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (typeFilter) params.set("type", typeFilter);
      if (q.trim()) params.set("q", q.trim());
      const res = await fetch(`/api/trade-board?${params.toString()}`, {
        cache: "no-store",
      });
      if (res.ok) {
        const data = await res.json();
        setItems(data.opportunities ?? []);
        setCanViewContact(Boolean(data.canViewContact));
      }
    } finally {
      setLoading(false);
    }
  }, [typeFilter, q]);

  useEffect(() => {
    loadBoard();
  }, [loadBoard]);

  async function handlePost(e: React.FormEvent) {
    e.preventDefault();
    setPosting(true);
    setPostError(null);
    const res = await fetch("/api/trade-board", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        type,
        sector,
        corridor,
        summary,
        details,
      }),
    });
    const data = await res.json();
    setPosting(false);
    if (!res.ok) {
      setPostError(data.error || "Unable to publish listing.");
    } else {
      setShowPostModal(false);
      setTitle("");
      setSector("");
      setSummary("");
      setDetails("");
      loadBoard();
    }
  }

  return (
    <div>
      <PageHero
        eyebrow={t.tradeBoard.eyebrow}
        title={t.tradeBoard.title}
        subtitle={t.tradeBoard.subtitle}
        backgroundImages={[
          "/images/hero/slider-4.jpg",
          "/images/hero/slider-6.jpg",
        ]}
      />

      <section className="py-12 sm:py-16 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Controls Bar */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 shadow-xs">
            <div className="flex flex-wrap items-center gap-3 flex-1">
              <div className="relative min-w-[220px] flex-1 max-w-sm">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search sector, product, company..."
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
              >
                <option value="">All Opportunity Types</option>
                {Object.entries(TYPE_LABELS).map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            {canViewContact ? (
              <button
                type="button"
                onClick={() => setShowPostModal(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C8102E] hover:bg-[#9E0B23] text-white text-sm font-semibold transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                {t.tradeBoard.postBtn}
              </button>
            ) : (
              <Link
                href="/login?next=/trade-board"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1F3A] text-white text-xs font-semibold"
              >
                <Lock className="w-3.5 h-3.5 text-[#C89B3C]" />
                {t.nav.signIn}
              </Link>
            )}
          </div>

          {!canViewContact && (
            <div className="rounded-xl bg-[#F3E8CE]/60 border border-[#C89B3C]/40 px-5 py-3.5 text-xs sm:text-sm text-[#0B1F3A] flex flex-wrap items-center justify-between gap-3">
              <span>{t.tradeBoard.signInPrompt}</span>
              <Link href="/membership#apply" className="font-bold underline">
                {t.nav.joinUs} →
              </Link>
            </div>
          )}

          {/* Listings */}
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-40 rounded-2xl bg-slate-200/70 animate-pulse"
                />
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500">
              No active trade opportunities found.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="group rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-32 overflow-hidden bg-slate-100">
                      <img
                        src={
                          TYPE_IMAGES[item.type] ||
                          "/images/services/service-1.jpg"
                        }
                        alt={item.sector}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/55 via-[#0B1F3A]/10 to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0B1F3A]/90 text-white text-xs font-semibold backdrop-blur-xs">
                          <Handshake className="w-3.5 h-3.5 text-[#C89B3C]" />
                          {TYPE_LABELS[item.type] || item.type}
                        </span>
                        <span className="font-mono-data text-xs px-2.5 py-1 rounded-full bg-white/95 text-[#0B1F3A] font-semibold">
                          {item.corridor}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 pb-0">
                      <h2 className="font-serif-display text-2xl font-bold text-[#0B1F3A]">
                        {item.title}
                      </h2>
                      <p className="mt-1 text-xs font-semibold text-[#C8102E]">
                        {item.sector}
                      </p>
                      <p className="mt-3 text-sm text-slate-700 font-medium">
                        {item.summary}
                      </p>
                      <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                        {item.details}
                      </p>
                    </div>
                  </div>

                  <div className="mx-6 mb-6 mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div>
                      <div className="font-semibold text-[#0B1F3A]">
                        {item.author.companyName || item.author.fullName}
                      </div>
                      <div className="text-slate-500">
                        {item.author.fullName}
                        {item.author.city ? ` · ${item.author.city}` : ""}
                      </div>
                    </div>

                    {item.contactEmail ? (
                      <a
                        href={`mailto:${item.contactEmail}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold hover:bg-emerald-100"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        {item.contactEmail}
                      </a>
                    ) : (
                      <Link
                        href="/login?next=/trade-board"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-600 font-semibold hover:bg-slate-200"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        Member Contact
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Post Opportunity Modal */}
      {showPostModal && user && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h3 className="font-serif-display text-2xl font-bold text-[#0B1F3A]">
                Post Bilateral Trade Opportunity
              </h3>
              <button
                type="button"
                onClick={() => setShowPostModal(false)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePost} className="mt-4 space-y-3.5">
              {postError && (
                <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
                  {postError}
                </div>
              )}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Seeking Queensland Distributor for Turkish Olive Oil"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Type *
                  </label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    {Object.entries(TYPE_LABELS).map(([k, label]) => (
                      <option key={k} value={k}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Corridor *
                  </label>
                  <input
                    type="text"
                    required
                    value={corridor}
                    onChange={(e) => setCorridor(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Industry / Sector *
                </label>
                <input
                  type="text"
                  required
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  placeholder="e.g. Food & Beverage, Construction, Robotics"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Executive Summary *
                </label>
                <textarea
                  required
                  rows={2}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Full Commercial Details *
                </label>
                <textarea
                  required
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPostModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={posting}
                  className="px-5 py-2 rounded-xl bg-[#C8102E] text-white text-xs font-semibold cursor-pointer"
                >
                  {posting ? "Publishing..." : "Publish Opportunity"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
