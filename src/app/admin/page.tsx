"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ClipboardList,
  Inbox,
  Plus,
  ShieldCheck,
  Users,
  XCircle,
} from "lucide-react";
import { useAuth } from "@/components/AuthProvider";

interface OverviewData {
  stats: {
    totalMembers: number;
    activeMembers: number;
    pendingApplications: number;
    openInquiries: number;
    totalSeminars: number;
  };
  applications: Array<{
    id: string;
    tier: string;
    fullName: string;
    email: string;
    mobilePhone: string;
    companyName: string | null;
    industry: string | null;
    educationalInstitution: string | null;
    status: string;
    createdAt: string;
  }>;
  members: Array<{
    id: string;
    email: string;
    fullName: string;
    role: string;
    membershipTier: string;
    membershipStatus: string;
    memberNumber: string | null;
    companyName: string | null;
  }>;
  inquiries: Array<{
    id: string;
    source: string;
    fullName: string;
    email: string;
    phone: string | null;
    subject: string;
    message: string;
    status: string;
    createdAt: string;
  }>;
  seminars: Array<{
    id: string;
    titleEn: string;
    category: string;
    startsAt: string;
    capacity: number;
    _count: { rsvps: number };
  }>;
}

export default function AdminDashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const [data, setData] = useState<OverviewData | null>(null);
  const [tab, setTab] = useState<"apps" | "members" | "seminars" | "inquiries">(
    "apps"
  );
  const [semTitleEn, setSemTitleEn] = useState("");
  const [semCategory, setSemCategory] = useState("Exports / Imports");
  const [semSpeaker, setSemSpeaker] = useState("");
  const [semLocation, setSemLocation] = useState("Brisbane CBD");
  const [semDate, setSemDate] = useState("2027-08-19T18:00");
  const [semSummary, setSemSummary] = useState("");
  const [semMsg, setSemMsg] = useState<string | null>(null);

  const loadOverview = useCallback(async () => {
    const res = await fetch("/api/admin/overview", { cache: "no-store" });
    if (res.ok) {
      setData(await res.json());
    }
  }, []);

  useEffect(() => {
    if (user?.role === "ADMIN") {
      loadOverview();
    }
  }, [user, loadOverview]);

  async function decideApplication(id: string, status: "APPROVED" | "REJECTED") {
    await fetch(`/api/admin/applications/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    loadOverview();
  }

  async function updateMemberStatus(id: string, membershipStatus: string) {
    await fetch(`/api/admin/members/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ membershipStatus }),
    });
    loadOverview();
  }

  async function updateInquiryStatus(id: string, status: string) {
    await fetch(`/api/admin/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    loadOverview();
  }

  async function createSeminar(e: React.FormEvent) {
    e.preventDefault();
    setSemMsg(null);
    const start = new Date(semDate);
    const end = new Date(start.getTime() + 2 * 60 * 60 * 1000);
    const res = await fetch("/api/seminars", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        titleEn: semTitleEn,
        titleTr: semTitleEn,
        category: semCategory,
        summaryEn: semSummary,
        summaryTr: semSummary,
        descriptionEn: semSummary,
        descriptionTr: semSummary,
        speakerName: semSpeaker,
        speakerRole: "QTCCI Guest Expert",
        location: semLocation,
        isOnline: false,
        startsAt: start.toISOString(),
        endsAt: end.toISOString(),
        capacity: 60,
        membersOnly: true,
        priceAud: 0,
      }),
    });
    if (res.ok) {
      setSemTitleEn("");
      setSemSpeaker("");
      setSemSummary("");
      setSemMsg("New seminar created and published.");
      loadOverview();
    } else {
      setSemMsg("Failed to create seminar (check all fields).");
    }
  }

  if (authLoading) {
    return <div className="py-24 text-center text-slate-500">Loading admin console...</div>;
  }

  if (!user || user.role !== "ADMIN") {
    return (
      <section className="py-24 bg-[#FAF9F6] text-center px-4">
        <div className="max-w-md mx-auto bg-white rounded-2xl border border-slate-200 p-8">
          <ShieldCheck className="w-10 h-10 text-[#C8102E] mx-auto" />
          <h1 className="mt-3 font-serif-display text-3xl font-bold text-[#0B1F3A]">
            Board Admin Access Required
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Sign in with an Admin credential to review applications and manage members.
          </p>
          <Link
            href="/login"
            className="mt-6 inline-block px-6 py-3 rounded-xl bg-[#0B1F3A] text-white text-sm font-semibold"
          >
            Go to Sign In
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div className="py-10 sm:py-14 bg-[#FAF9F6] min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#C8102E]">
            QTCCI Secretariat &amp; Board Console
          </p>
          <h1 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#0B1F3A]">
            Chamber Admin Dashboard
          </h1>
        </div>

        {/* KPIs */}
        {data && (
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { label: "Total Members", val: data.stats.totalMembers },
              { label: "Active Members", val: data.stats.activeMembers },
              { label: "Pending Apps", val: data.stats.pendingApplications },
              { label: "Open Inquiries", val: data.stats.openInquiries },
              { label: "Seminars", val: data.stats.totalSeminars },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="bg-white rounded-2xl border border-slate-200 p-5"
              >
                <div className="font-serif-display text-3xl font-bold text-[#0B1F3A]">
                  {kpi.val}
                </div>
                <div className="text-xs font-medium text-slate-500 mt-1">
                  {kpi.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
          {[
            { id: "apps", label: "Membership Applications", icon: ClipboardList },
            { id: "members", label: "Members Directory", icon: Users },
            { id: "seminars", label: "Seminars Manager", icon: Plus },
            { id: "inquiries", label: "Inquiries Inbox", icon: Inbox },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as typeof tab)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer ${
                  tab === item.id
                    ? "bg-[#0B1F3A] text-white"
                    : "bg-white border border-slate-200 text-slate-700"
                }`}
              >
                <Icon className="w-4 h-4 text-[#C89B3C]" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Applications */}
        {data && tab === "apps" && (
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="divide-y divide-slate-100">
              {data.applications.map((app) => (
                <div
                  key={app.id}
                  className="p-5 flex flex-wrap items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F3E8CE] text-[#0B1F3A] text-[11px] font-bold">
                        {app.tier}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          app.status === "APPROVED"
                            ? "bg-emerald-100 text-emerald-800"
                            : app.status === "REJECTED"
                            ? "bg-red-100 text-red-700"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {app.status}
                      </span>
                    </div>
                    <div className="mt-1.5 font-bold text-[#0B1F3A]">
                      {app.fullName}
                      {app.companyName ? ` · ${app.companyName}` : ""}
                      {app.educationalInstitution
                        ? ` · ${app.educationalInstitution}`
                        : ""}
                    </div>
                    <div className="text-xs text-slate-500">
                      {app.email} · {app.mobilePhone}
                      {app.industry ? ` · ${app.industry}` : ""}
                    </div>
                  </div>

                  {app.status === "PENDING" && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => decideApplication(app.id, "APPROVED")}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Approve &amp; Issue ID
                      </button>
                      <button
                        type="button"
                        onClick={() => decideApplication(app.id, "REJECTED")}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold cursor-pointer"
                      >
                        <XCircle className="w-4 h-4" />
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Members */}
        {data && tab === "members" && (
          <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#FAF9F6] border-b border-slate-200 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Member ID</th>
                  <th className="px-4 py-3">Name &amp; Company</th>
                  <th className="px-4 py-3">Tier</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.members.map((m) => (
                  <tr key={m.id}>
                    <td className="px-4 py-3 font-mono-data text-xs">
                      {m.memberNumber || "—"}
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-[#0B1F3A]">
                        {m.fullName}
                      </div>
                      <div className="text-xs text-slate-500">
                        {m.companyName || m.email}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs font-semibold">
                      {m.membershipTier}
                    </td>
                    <td className="px-4 py-3 text-xs font-bold">
                      {m.membershipStatus}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={m.membershipStatus}
                        onChange={(e) =>
                          updateMemberStatus(m.id, e.target.value)
                        }
                        className="px-2.5 py-1 rounded-lg border border-slate-300 text-xs bg-white"
                      >
                        <option value="ACTIVE">ACTIVE</option>
                        <option value="PENDING">PENDING</option>
                        <option value="EXPIRED">EXPIRED</option>
                        <option value="REJECTED">REJECTED</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Seminars Manager */}
        {data && tab === "seminars" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
              <h2 className="font-serif-display text-2xl font-bold text-[#0B1F3A]">
                Scheduled Seminars
              </h2>
              {data.seminars.map((s) => (
                <div
                  key={s.id}
                  className="rounded-xl border border-slate-200 p-4 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-xs font-semibold text-[#C8102E]">
                      {s.category}
                    </div>
                    <div className="font-bold text-[#0B1F3A] text-sm">
                      {s.titleEn}
                    </div>
                    <div className="text-xs text-slate-500">
                      {new Date(s.startsAt).toLocaleDateString("en-AU")}
                    </div>
                  </div>
                  <div className="font-mono-data text-xs font-semibold text-[#0B1F3A]">
                    {s._count.rsvps} / {s.capacity} RSVPs
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={createSeminar}
              className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-3.5"
            >
              <h2 className="font-serif-display text-2xl font-bold text-[#0B1F3A]">
                Publish New Seminar
              </h2>
              {semMsg && (
                <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-800">
                  {semMsg}
                </div>
              )}
              <input
                type="text"
                required
                value={semTitleEn}
                onChange={(e) => setSemTitleEn(e.target.value)}
                placeholder="Seminar Title *"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
              <select
                value={semCategory}
                onChange={(e) => setSemCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
              >
                <option>Exports / Imports</option>
                <option>Start-ups</option>
                <option>Taxation / Legislation</option>
                <option>Strategic Marketing</option>
                <option>Customer Experience</option>
                <option>Project Management</option>
              </select>
              <input
                type="text"
                required
                value={semSpeaker}
                onChange={(e) => setSemSpeaker(e.target.value)}
                placeholder="Speaker Name *"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
              <input
                type="text"
                required
                value={semLocation}
                onChange={(e) => setSemLocation(e.target.value)}
                placeholder="Location *"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
              <input
                type="datetime-local"
                required
                value={semDate}
                onChange={(e) => setSemDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
              <textarea
                required
                rows={3}
                value={semSummary}
                onChange={(e) => setSemSummary(e.target.value)}
                placeholder="Executive summary (min 10 chars) *"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#C8102E] text-white text-sm font-semibold cursor-pointer"
              >
                Create Seminar
              </button>
            </form>
          </div>
        )}

        {/* Inquiries */}
        {data && tab === "inquiries" && (
          <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100">
            {data.inquiries.map((inq) => (
              <div
                key={inq.id}
                className="p-5 flex flex-wrap items-start justify-between gap-4"
              >
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="px-2 py-0.5 rounded bg-[#0B1F3A] text-white font-semibold">
                      {inq.source}
                    </span>
                    <span className="font-semibold text-[#C8102E]">
                      {inq.subject}
                    </span>
                  </div>
                  <div className="mt-1 font-bold text-[#0B1F3A] text-sm">
                    {inq.fullName} · {inq.email}
                    {inq.phone ? ` · ${inq.phone}` : ""}
                  </div>
                  <p className="mt-1 text-xs text-slate-600">{inq.message}</p>
                </div>

                <select
                  value={inq.status}
                  onChange={(e) => updateInquiryStatus(inq.id, e.target.value)}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white font-semibold"
                >
                  <option value="NEW">NEW</option>
                  <option value="IN_REVIEW">IN_REVIEW</option>
                  <option value="RESOLVED">RESOLVED</option>
                </select>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
