"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Calendar,
  CalendarPlus,
  CheckCircle2,
  Lock,
  MapPin,
  Users,
  Video,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { InquiryForm } from "@/components/InquiryForm";
import { useLanguage } from "@/components/LanguageProvider";
import { useAuth } from "@/components/AuthProvider";
import { TeaserUpgradeBanner } from "@/components/MemberGateLockView";
import type { AccessMode } from "@/lib/accessControl";
import { SEMINAR_TRACKS } from "@/data/siteContent";

interface SeminarItem {
  id: string;
  slug: string;
  titleEn: string;
  titleTr: string;
  category: string;
  summaryEn: string;
  summaryTr: string;
  descriptionEn: string;
  descriptionTr: string;
  speakerName: string;
  speakerRole: string;
  location: string;
  isOnline: boolean;
  startsAt: string;
  endsAt: string;
  capacity: number;
  membersOnly: boolean;
  priceAud: number;
  imageUrl: string | null;
  confirmedCount: number;
  userRsvp: boolean;
}

export function SeminarsClient({
  accessMode,
  isMember,
}: {
  accessMode: AccessMode;
  isMember: boolean;
}) {
  const { lang, t } = useLanguage();
  const { user } = useAuth();
  const [seminars, setSeminars] = useState<SeminarItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [membersOnlyFilter, setMembersOnlyFilter] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [guestModalSeminar, setGuestModalSeminar] = useState<SeminarItem | null>(
    null
  );
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestCompany, setGuestCompany] = useState("");
  const [feedback, setFeedback] = useState<{
    type: "ok" | "err";
    msg: string;
  } | null>(null);

  const loadSeminars = useCallback(async () => {
    try {
      const res = await fetch("/api/seminars", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setSeminars(data.seminars ?? []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSeminars();
  }, [loadSeminars]);

  async function handleRsvp(sem: SeminarItem) {
    setFeedback(null);
    if (sem.userRsvp) {
      setBusyId(sem.id);
      const res = await fetch(`/api/seminars/${sem.id}/rsvp`, {
        method: "DELETE",
      });
      setBusyId(null);
      if (res.ok) {
        setFeedback({
          type: "ok",
          msg: lang === "tr" ? "Kaydınız iptal edildi." : "RSVP cancelled.",
        });
        loadSeminars();
      }
      return;
    }

    if (!user && !sem.membersOnly) {
      setGuestModalSeminar(sem);
      return;
    }

    setBusyId(sem.id);
    const res = await fetch(`/api/seminars/${sem.id}/rsvp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}),
    });
    const data = await res.json();
    setBusyId(null);
    if (!res.ok) {
      setFeedback({ type: "err", msg: data.error || "RSVP failed." });
    } else {
      setFeedback({
        type: "ok",
        msg:
          lang === "tr"
            ? "Seminer kaydınız onaylandı!"
            : "Your RSVP is confirmed!",
      });
      loadSeminars();
    }
  }

  async function submitGuestRsvp(e: React.FormEvent) {
    e.preventDefault();
    if (!guestModalSeminar) return;
    setBusyId(guestModalSeminar.id);
    const res = await fetch(`/api/seminars/${guestModalSeminar.id}/rsvp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        attendeeName: guestName,
        attendeeEmail: guestEmail,
        companyName: guestCompany,
      }),
    });
    const data = await res.json();
    setBusyId(null);
    if (!res.ok) {
      setFeedback({ type: "err", msg: data.error || "RSVP failed." });
    } else {
      setGuestModalSeminar(null);
      setGuestName("");
      setGuestEmail("");
      setGuestCompany("");
      setFeedback({
        type: "ok",
        msg:
          lang === "tr"
            ? "Misafir kaydınız onaylandı!"
            : "Guest RSVP confirmed!",
      });
      loadSeminars();
    }
  }

  const visibleSeminars = seminars.filter((s) => {
    if (categoryFilter !== "ALL" && s.category !== categoryFilter) return false;
    if (membersOnlyFilter && !s.membersOnly) return false;
    return true;
  });

  const showTeaser = accessMode === "TEASER" && !isMember;

  return (
    <div>
      <PageHero
        eyebrow={t.seminars.eyebrow}
        title={t.seminars.title}
        subtitle={t.seminars.body}
        backgroundImages={[
          "/images/hero/slider-4.jpg",
          "/images/pillars/inform.jpg",
        ]}
      />

      <section className="py-16 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {showTeaser && (
            <div className="mb-8">
              <TeaserUpgradeBanner
                routePath="/seminars"
                titleEn="Member Seminars & Executive Briefings"
                titleTr="Üyelere Özel Seminerler ve Yönetici Brifingleri"
                descriptionEn="Active QTCCI members receive complimentary priority seating, archived presentation slides, and on-demand recordings in the Members-Only Vault."
                descriptionTr="Aktif QTCCI üyeleri ücretsiz öncelikli kontenjan ve Üyelere Özel Kasa içindeki sunum/video arşivine erişim hakkı kazanır."
              />
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <h2 className="font-serif-display text-3xl font-bold text-[#0B1F3A]">
              {t.seminars.upcomingTitle}
            </h2>

            <div className="flex flex-wrap items-center gap-3">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-700"
              >
                <option value="ALL">{t.seminars.allCategories}</option>
                {SEMINAR_TRACKS.map((tr) => (
                  <option key={tr.id} value={tr.topicKey}>
                    {lang === "tr" ? tr.titleTr : tr.titleEn}
                  </option>
                ))}
              </select>

              <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={membersOnlyFilter}
                  onChange={(e) => setMembersOnlyFilter(e.target.checked)}
                  className="rounded text-[#C8102E]"
                />
                {t.seminars.membersOnlyOnly}
              </label>
            </div>
          </div>

          {feedback && (
            <div
              className={`mb-6 rounded-xl px-4 py-3 text-sm font-medium flex items-center justify-between ${
                feedback.type === "ok"
                  ? "bg-emerald-50 border border-emerald-200 text-emerald-800"
                  : "bg-red-50 border border-red-200 text-red-700"
              }`}
            >
              <span>{feedback.msg}</span>
              {!user && feedback.type === "err" && (
                <Link href="/login?next=/seminars" className="underline font-bold ml-4">
                  {t.nav.signIn} →
                </Link>
              )}
            </div>
          )}

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className="h-64 rounded-2xl bg-slate-200/70 animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {visibleSeminars.map((sem, idx) => {
                const seatsLeft = Math.max(0, sem.capacity - sem.confirmedCount);
                const coverImage =
                  sem.imageUrl || `/images/seminars/seminar-${(idx % 6) + 1}.jpg`;
                return (
                  <div
                    key={sem.id}
                    className="group rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-52 overflow-hidden bg-slate-100">
                        <img
                          src={coverImage}
                          alt={lang === "tr" ? sem.titleTr : sem.titleEn}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/40 via-transparent to-transparent" />
                        <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                          <span className="px-2.5 py-1 rounded-full bg-[#0B1F3A]/90 text-white text-xs font-semibold backdrop-blur-xs">
                            {sem.category}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold shadow-xs ${
                              sem.membersOnly
                                ? "bg-[#F3E8CE] text-[#0B1F3A]"
                                : "bg-emerald-100 text-emerald-800"
                            }`}
                          >
                            {sem.membersOnly && <Lock className="w-3 h-3" />}
                            {sem.membersOnly
                              ? t.seminars.membersOnlyTag
                              : t.seminars.openTag}
                          </span>
                        </div>
                      </div>

                      <div className="p-6 pb-0">
                        <h3 className="font-serif-display text-2xl font-bold text-[#0B1F3A]">
                          {lang === "tr" ? sem.titleTr : sem.titleEn}
                        </h3>
                        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                          {lang === "tr" ? sem.descriptionTr : sem.descriptionEn}
                        </p>

                        <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-600">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-[#C8102E] shrink-0" />
                            <span>
                              {new Date(sem.startsAt).toLocaleString("en-AU", {
                                dateStyle: "medium",
                                timeStyle: "short",
                                timeZone: "Australia/Brisbane",
                              })}{" "}
                              AEST
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            {sem.isOnline ? (
                              <Video className="w-4 h-4 text-[#C89B3C] shrink-0" />
                            ) : (
                              <MapPin className="w-4 h-4 text-[#C89B3C] shrink-0" />
                            )}
                            <span>{sem.location}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-[#0B1F3A] shrink-0" />
                            <span>
                              {seatsLeft} {t.seminars.seatsLeft} ({sem.capacity})
                            </span>
                          </div>
                          <div className="font-semibold text-[#0B1F3A]">
                            {sem.speakerName}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mx-6 mb-6 mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        disabled={busyId === sem.id}
                        onClick={() => handleRsvp(sem)}
                        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                          sem.userRsvp
                            ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                            : "bg-[#C8102E] text-white hover:bg-[#9E0B23]"
                        }`}
                      >
                        {sem.userRsvp ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" />
                            {t.seminars.rsvpDone} · {t.seminars.cancelRsvp}
                          </>
                        ) : (
                          t.seminars.rsvpBtn
                        )}
                      </button>

                      <a
                        href={`/api/seminars/${sem.id}/ics`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-100 transition"
                      >
                        <CalendarPlus className="w-4 h-4 text-[#C89B3C]" />
                        {t.seminars.addToCal}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif-display text-3xl font-bold text-[#0B1F3A] mb-8">
            {t.seminars.tracksTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {SEMINAR_TRACKS.map((track) => (
              <div
                key={track.id}
                className="group rounded-2xl border border-slate-200 bg-[#FAF9F6] overflow-hidden shadow-xs hover:shadow-md transition flex flex-col"
              >
                <div className="relative h-44 overflow-hidden bg-slate-100">
                  <img
                    src={track.imageUrl}
                    alt={lang === "tr" ? track.titleTr : track.titleEn}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/35 via-transparent to-transparent" />
                </div>
                <div className="p-5">
                  <h3 className="font-serif-display text-xl font-bold text-[#0B1F3A]">
                    {lang === "tr" ? track.titleTr : track.titleEn}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    {lang === "tr" ? track.descTr : track.descEn}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 max-w-3xl mx-auto">
            <InquiryForm
              source="SEMINAR"
              showPhone
              subjectOptions={SEMINAR_TRACKS.map((s) => s.topicKey)}
              title={t.seminars.formTitle}
              subtitle={t.seminars.formSubtitle}
            />
          </div>
        </div>
      </section>

      {guestModalSeminar && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <h3 className="font-serif-display text-2xl font-bold text-[#0B1F3A]">
              {lang === "tr" ? "Misafir Seminer Kaydı" : "Guest Seminar RSVP"}
            </h3>
            <p className="mt-1 text-xs text-slate-600">
              {lang === "tr"
                ? guestModalSeminar.titleTr
                : guestModalSeminar.titleEn}
            </p>
            <form onSubmit={submitGuestRsvp} className="mt-4 space-y-3">
              <input
                type="text"
                required
                placeholder="Full Name"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
              <input
                type="email"
                required
                placeholder="Email Address"
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
              <input
                type="text"
                placeholder="Company (Optional)"
                value={guestCompany}
                onChange={(e) => setGuestCompany(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setGuestModalSeminar(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#C8102E] text-white text-xs font-semibold cursor-pointer"
                >
                  Confirm RSVP
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
