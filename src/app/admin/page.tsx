"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ClipboardList,
  FileCheck2,
  Inbox,
  Lock,
  Plus,
  ShieldCheck,
  Sparkles,
  Trash2,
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
    openSupportRequests: number;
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
  accessPolicies: Array<{
    key: string;
    labelEn: string;
    labelTr: string;
    descriptionEn: string;
    routePath: string;
    accessMode: "PUBLIC" | "TEASER" | "MEMBERS_ONLY";
  }>;
  supportRequests: Array<{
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
    user: {
      fullName: string;
      email: string;
      companyName: string | null;
      memberNumber: string | null;
    };
  }>;
  vaultResources: Array<{
    id: string;
    titleEn: string;
    category: string;
    speakerName: string | null;
    durationLabel: string | null;
  }>;
  vettedAdvisors: Array<{
    id: string;
    fullName: string;
    firmName: string;
    specialty: string;
    city: string;
  }>;
  memberPerks: Array<{
    id: string;
    titleEn: string;
    partnerName: string;
    discountBadge: string;
    redemptionCode: string;
  }>;
}

type AdminTab =
  | "apps"
  | "members"
  | "seminars"
  | "inquiries"
  | "access"
  | "support"
  | "vault";

export default function AdminDashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const [data, setData] = useState<OverviewData | null>(null);
  const [tab, setTab] = useState<AdminTab>("apps");

  // Seminar form
  const [semTitleEn, setSemTitleEn] = useState("");
  const [semCategory, setSemCategory] = useState("Exports / Imports");
  const [semSpeaker, setSemSpeaker] = useState("");
  const [semLocation, setSemLocation] = useState("Brisbane CBD");
  const [semDate, setSemDate] = useState("2027-08-19T18:00");
  const [semSummary, setSemSummary] = useState("");
  const [semMsg, setSemMsg] = useState<string | null>(null);

  // Access Control feedback
  const [accessMsg, setAccessMsg] = useState<string | null>(null);
  const [busyKey, setBusyKey] = useState<string | null>(null);

  // Support Desk inline response edits
  const [supportDrafts, setSupportDrafts] = useState<
    Record<string, { status: string; adminResponse: string }>
  >({});
  const [supportMsg, setSupportMsg] = useState<string | null>(null);

  // Vault Manager state
  const [vaultKind, setVaultKind] = useState<"resource" | "advisor" | "perk">(
    "resource"
  );
  const [vaultMsg, setVaultMsg] = useState<string | null>(null);
  const [resTitle, setResTitle] = useState("");
  const [resCategory, setResCategory] = useState("SEMINAR_SLIDES");
  const [resSpeaker, setResSpeaker] = useState("");
  const [resDuration, setResDuration] = useState("");
  const [resSummary, setResSummary] = useState("");
  const [resSlidesUrl, setResSlidesUrl] = useState("");
  const [advName, setAdvName] = useState("");
  const [advFirm, setAdvFirm] = useState("");
  const [advSpecialty, setAdvSpecialty] = useState("LEGAL_MIGRATION");
  const [advEmail, setAdvEmail] = useState("");
  const [advBio, setAdvBio] = useState("");
  const [advBenefit, setAdvBenefit] = useState("");
  const [perkPartner, setPerkPartner] = useState("");
  const [perkCategory, setPerkCategory] = useState("LEGAL_TAX");
  const [perkTitle, setPerkTitle] = useState("");
  const [perkBadge, setPerkBadge] = useState("15% OFF");
  const [perkCode, setPerkCode] = useState("");
  const [perkDesc, setPerkDesc] = useState("");

  const loadOverview = useCallback(async () => {
    const res = await fetch("/api/admin/overview", { cache: "no-store" });
    if (res.ok) {
      const json: OverviewData = await res.json();
      setData(json);
      const drafts: Record<string, { status: string; adminResponse: string }> = {};
      for (const sr of json.supportRequests ?? []) {
        drafts[sr.id] = {
          status: sr.status,
          adminResponse: sr.adminResponse || "",
        };
      }
      setSupportDrafts(drafts);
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

  async function updateAccessPolicy(
    key: string,
    accessMode: "PUBLIC" | "TEASER" | "MEMBERS_ONLY"
  ) {
    setBusyKey(key);
    setAccessMsg(null);
    const res = await fetch("/api/admin/access-policies", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, accessMode }),
    });
    setBusyKey(null);
    if (res.ok) {
      setAccessMsg(`Updated "${key}" visibility to ${accessMode}.`);
      loadOverview();
    } else {
      const err = await res.json().catch(() => ({}));
      setAccessMsg(err.error || "Failed to update policy.");
    }
  }

  async function saveSupportDecision(id: string) {
    const draft = supportDrafts[id];
    if (!draft) return;
    setSupportMsg(null);
    const res = await fetch(`/api/admin/support-requests/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        status: draft.status,
        adminResponse: draft.adminResponse,
      }),
    });
    if (res.ok) {
      setSupportMsg("Support request updated.");
      loadOverview();
    } else {
      setSupportMsg("Failed to save support request update.");
    }
  }

  async function addVaultItem(e: React.FormEvent) {
    e.preventDefault();
    setVaultMsg(null);
    let payload: Record<string, unknown>;
    if (vaultKind === "resource") {
      payload = {
        kind: "resource",
        titleEn: resTitle,
        titleTr: resTitle,
        category: resCategory,
        speakerName: resSpeaker || null,
        durationLabel: resDuration || null,
        summaryEn: resSummary,
        summaryTr: resSummary,
        slidesUrl: resSlidesUrl || null,
      };
    } else if (vaultKind === "advisor") {
      payload = {
        kind: "advisor",
        fullName: advName,
        firmName: advFirm,
        specialty: advSpecialty,
        bioEn: advBio,
        bioTr: advBio,
        memberBenefitEn: advBenefit,
        memberBenefitTr: advBenefit,
        contactEmail: advEmail,
      };
    } else {
      payload = {
        kind: "perk",
        partnerName: perkPartner,
        category: perkCategory,
        titleEn: perkTitle,
        titleTr: perkTitle,
        discountBadge: perkBadge,
        descriptionEn: perkDesc,
        descriptionTr: perkDesc,
        redemptionCode: perkCode,
      };
    }

    const res = await fetch("/api/admin/vault", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setVaultMsg("Vault item added and published to Active Members.");
      setResTitle("");
      setResSpeaker("");
      setResDuration("");
      setResSummary("");
      setResSlidesUrl("");
      setAdvName("");
      setAdvFirm("");
      setAdvEmail("");
      setAdvBio("");
      setAdvBenefit("");
      setPerkPartner("");
      setPerkTitle("");
      setPerkCode("");
      setPerkDesc("");
      loadOverview();
    } else {
      const err = await res.json().catch(() => ({}));
      setVaultMsg(err.error || "Failed to create Vault item.");
    }
  }

  async function deleteVaultItem(
    kind: "resource" | "advisor" | "perk",
    id: string
  ) {
    await fetch("/api/admin/vault", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, id }),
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
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { label: "Total Members", val: data.stats.totalMembers },
              { label: "Active Members", val: data.stats.activeMembers },
              { label: "Pending Apps", val: data.stats.pendingApplications },
              { label: "Open Inquiries", val: data.stats.openInquiries },
              { label: "Seminars", val: data.stats.totalSeminars },
              { label: "Open Support", val: data.stats.openSupportRequests },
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
            { id: "apps", label: "Applications", icon: ClipboardList },
            { id: "members", label: "Members", icon: Users },
            { id: "access", label: "Access Control", icon: Lock },
            { id: "support", label: "Support & Visa Desk", icon: FileCheck2 },
            { id: "vault", label: "Vault Manager", icon: Sparkles },
            { id: "seminars", label: "Seminars", icon: Plus },
            { id: "inquiries", label: "Inquiries", icon: Inbox },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as AdminTab)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer ${
                  tab === item.id
                    ? "bg-[#0B1F3A] text-white"
                    : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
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

        {/* Section Access Control */}
        {data && tab === "access" && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
            <div>
              <h2 className="font-serif-display text-2xl font-bold text-[#0B1F3A]">
                Server-Enforced Section Access Control
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Control whether each section is open publicly, shows a curated preview (&ldquo;Teaser&rdquo;), or requires an Active QTCCI Member login (&ldquo;Members-Only&rdquo;). Enforced server-side on pages and APIs immediately.
              </p>
            </div>

            {accessMsg && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs sm:text-sm text-emerald-800">
                {accessMsg}
              </div>
            )}

            <div className="divide-y divide-slate-100">
              {data.accessPolicies.map((pol) => {
                const isVault = pol.key === "vault";
                return (
                  <div
                    key={pol.key}
                    className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[#0B1F3A]">
                          {pol.labelEn}
                        </span>
                        <span className="font-mono-data text-[11px] text-slate-400">
                          {pol.routePath}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {pol.descriptionEn}
                      </p>
                    </div>

                    {isVault ? (
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B1F3A] text-[#F3E8CE] text-xs font-bold shrink-0">
                        <Lock className="w-3.5 h-3.5 text-[#C89B3C]" />
                        MEMBERS_ONLY (Protected)
                      </span>
                    ) : (
                      <div className="inline-flex rounded-xl bg-[#FAF9F6] border border-slate-200 p-1 shrink-0">
                        {(["PUBLIC", "TEASER", "MEMBERS_ONLY"] as const).map(
                          (mode) => {
                            const active = pol.accessMode === mode;
                            return (
                              <button
                                key={mode}
                                type="button"
                                disabled={busyKey === pol.key}
                                onClick={() => updateAccessPolicy(pol.key, mode)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                                  active
                                    ? mode === "MEMBERS_ONLY"
                                      ? "bg-[#C8102E] text-white"
                                      : mode === "TEASER"
                                      ? "bg-[#C89B3C] text-[#0B1F3A]"
                                      : "bg-[#0B1F3A] text-white"
                                    : "text-slate-600 hover:text-[#0B1F3A]"
                                }`}
                              >
                                {mode === "PUBLIC"
                                  ? "Public"
                                  : mode === "TEASER"
                                  ? "Teaser"
                                  : "Members-Only"}
                              </button>
                            );
                          }
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Support & Visa Desk */}
        {data && tab === "support" && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
            <div>
              <h2 className="font-serif-display text-2xl font-bold text-[#0B1F3A]">
                Chamber Support &amp; Visa Letter Desk
              </h2>
              <p className="text-xs text-slate-600 mt-1">
                Review incoming member visa invitation letters, B2B intro requests, and delegation support filings. Setting status to ISSUED or DECLINED notifies the member by email.
              </p>
            </div>

            {supportMsg && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs text-emerald-800">
                {supportMsg}
              </div>
            )}

            {data.supportRequests.length === 0 ? (
              <p className="text-sm text-slate-500">
                No Chamber support or visa requests have been filed yet.
              </p>
            ) : (
              <div className="space-y-4">
                {data.supportRequests.map((sr) => {
                  const draft = supportDrafts[sr.id] ?? {
                    status: sr.status,
                    adminResponse: sr.adminResponse || "",
                  };
                  return (
                    <div
                      key={sr.id}
                      className="rounded-xl border border-slate-200 p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-mono-data font-bold text-[#0B1F3A] px-2.5 py-0.5 rounded bg-[#F3E8CE]">
                            {sr.referenceCode}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded font-bold ${
                              sr.urgency === "URGENT"
                                ? "bg-red-100 text-red-700"
                                : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {sr.urgency}
                          </span>
                          <span className="text-slate-500">
                            {sr.requestType.replace(/_/g, " ")}
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-slate-500">
                          {sr.user.fullName} ({sr.user.email})
                          {sr.user.companyName ? ` · ${sr.user.companyName}` : ""}
                        </span>
                      </div>

                      <div className="font-bold text-[#0B1F3A]">{sr.subject}</div>
                      {(sr.travelerName ||
                        sr.travelDates ||
                        sr.destinationCity ||
                        sr.counterpartyOrg) && (
                        <div className="text-xs text-slate-600 bg-[#FAF9F6] rounded-lg px-3 py-2 flex flex-wrap gap-4">
                          {sr.travelerName && (
                            <span>Traveler: {sr.travelerName}</span>
                          )}
                          {sr.passportNumberLast4 && (
                            <span>Passport Last 4: {sr.passportNumberLast4}</span>
                          )}
                          {sr.travelDates && <span>Dates: {sr.travelDates}</span>}
                          {sr.destinationCity && (
                            <span>City: {sr.destinationCity}</span>
                          )}
                          {sr.counterpartyOrg && (
                            <span>Org: {sr.counterpartyOrg}</span>
                          )}
                        </div>
                      )}
                      <p className="text-xs text-slate-700 whitespace-pre-wrap">
                        {sr.details}
                      </p>

                      <div className="pt-2 border-t border-slate-100 grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                        <div className="md:col-span-3">
                          <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                            Status
                          </label>
                          <select
                            value={draft.status}
                            onChange={(e) =>
                              setSupportDrafts((prev) => ({
                                ...prev,
                                [sr.id]: { ...draft, status: e.target.value },
                              }))
                            }
                            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white font-semibold"
                          >
                            <option value="SUBMITTED">SUBMITTED</option>
                            <option value="IN_REVIEW">IN_REVIEW</option>
                            <option value="ISSUED">ISSUED</option>
                            <option value="DECLINED">DECLINED</option>
                          </select>
                        </div>
                        <div className="md:col-span-7">
                          <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                            Secretariat Response / Letter Instructions
                          </label>
                          <input
                            type="text"
                            value={draft.adminResponse}
                            onChange={(e) =>
                              setSupportDrafts((prev) => ({
                                ...prev,
                                [sr.id]: {
                                  ...draft,
                                  adminResponse: e.target.value,
                                },
                              }))
                            }
                            placeholder="Response note emailed to member on ISSUED/DECLINED..."
                            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <button
                            type="button"
                            onClick={() => saveSupportDecision(sr.id)}
                            className="w-full py-2 rounded-lg bg-[#0B1F3A] hover:bg-[#132B4C] text-white text-xs font-semibold cursor-pointer"
                          >
                            Save &amp; Notify
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Vault Manager */}
        {data && tab === "vault" && (
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {[
                {
                  id: "resource",
                  label: `Resources (${data.vaultResources.length})`,
                },
                {
                  id: "advisor",
                  label: `Advisors (${data.vettedAdvisors.length})`,
                },
                { id: "perk", label: `Perks (${data.memberPerks.length})` },
              ].map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setVaultKind(sub.id as typeof vaultKind)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                    vaultKind === sub.id
                      ? "bg-[#C8102E] text-white"
                      : "bg-white border border-slate-200 text-slate-700"
                  }`}
                >
                  {sub.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
                <h2 className="font-serif-display text-2xl font-bold text-[#0B1F3A]">
                  {vaultKind === "resource"
                    ? "Published Vault Resources"
                    : vaultKind === "advisor"
                    ? "Vetted Advisor Panel"
                    : "Active Member-to-Member Perks"}
                </h2>
                {vaultKind === "resource" &&
                  data.vaultResources.map((r) => (
                    <div
                      key={r.id}
                      className="rounded-xl border border-slate-200 p-4 flex items-center justify-between gap-3"
                    >
                      <div>
                        <div className="text-[11px] font-bold text-[#C8102E]">
                          {r.category}
                          {r.durationLabel ? ` · ${r.durationLabel}` : ""}
                        </div>
                        <div className="font-bold text-sm text-[#0B1F3A]">
                          {r.titleEn}
                        </div>
                        {r.speakerName && (
                          <div className="text-xs text-slate-500">
                            {r.speakerName}
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteVaultItem("resource", r.id)}
                        className="p-2 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                {vaultKind === "advisor" &&
                  data.vettedAdvisors.map((a) => (
                    <div
                      key={a.id}
                      className="rounded-xl border border-slate-200 p-4 flex items-center justify-between gap-3"
                    >
                      <div>
                        <div className="text-[11px] font-bold text-[#C8102E]">
                          {a.specialty} · {a.city}
                        </div>
                        <div className="font-bold text-sm text-[#0B1F3A]">
                          {a.fullName} — {a.firmName}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteVaultItem("advisor", a.id)}
                        className="p-2 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                {vaultKind === "perk" &&
                  data.memberPerks.map((p) => (
                    <div
                      key={p.id}
                      className="rounded-xl border border-slate-200 p-4 flex items-center justify-between gap-3"
                    >
                      <div>
                        <div className="text-[11px] font-bold text-[#C89B3C]">
                          {p.discountBadge} · Code: {p.redemptionCode}
                        </div>
                        <div className="font-bold text-sm text-[#0B1F3A]">
                          {p.titleEn}
                        </div>
                        <div className="text-xs text-slate-500">
                          {p.partnerName}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteVaultItem("perk", p.id)}
                        className="p-2 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
              </div>

              <form
                onSubmit={addVaultItem}
                className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-3.5"
              >
                <h2 className="font-serif-display text-2xl font-bold text-[#0B1F3A]">
                  Add {vaultKind === "resource" ? "Vault Resource" : vaultKind === "advisor" ? "Vetted Advisor" : "Member Perk"}
                </h2>
                {vaultMsg && (
                  <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-800">
                    {vaultMsg}
                  </div>
                )}

                {vaultKind === "resource" && (
                  <>
                    <input
                      type="text"
                      required
                      value={resTitle}
                      onChange={(e) => setResTitle(e.target.value)}
                      placeholder="Resource Title *"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                    <select
                      value={resCategory}
                      onChange={(e) => setResCategory(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
                    >
                      <option value="SEMINAR_SLIDES">SEMINAR_SLIDES</option>
                      <option value="VIDEO_RECORDING">VIDEO_RECORDING</option>
                      <option value="MARKET_BRIEF">MARKET_BRIEF</option>
                      <option value="TEMPLATE">TEMPLATE</option>
                    </select>
                    <input
                      type="text"
                      value={resSpeaker}
                      onChange={(e) => setResSpeaker(e.target.value)}
                      placeholder="Speaker / Author"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                    <input
                      type="text"
                      value={resDuration}
                      onChange={(e) => setResDuration(e.target.value)}
                      placeholder="Duration / Format (e.g. 35 Slides)"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                    <input
                      type="url"
                      value={resSlidesUrl}
                      onChange={(e) => setResSlidesUrl(e.target.value)}
                      placeholder="Slides / File URL (optional)"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                    <textarea
                      required
                      rows={3}
                      value={resSummary}
                      onChange={(e) => setResSummary(e.target.value)}
                      placeholder="Executive summary (min 10 chars) *"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                  </>
                )}

                {vaultKind === "advisor" && (
                  <>
                    <input
                      type="text"
                      required
                      value={advName}
                      onChange={(e) => setAdvName(e.target.value)}
                      placeholder="Advisor Full Name *"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                    <input
                      type="text"
                      required
                      value={advFirm}
                      onChange={(e) => setAdvFirm(e.target.value)}
                      placeholder="Firm Name *"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                    <select
                      value={advSpecialty}
                      onChange={(e) => setAdvSpecialty(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
                    >
                      <option value="LEGAL_MIGRATION">LEGAL_MIGRATION</option>
                      <option value="TAX_ACCOUNTING">TAX_ACCOUNTING</option>
                      <option value="CUSTOMS_FREIGHT">CUSTOMS_FREIGHT</option>
                      <option value="GRANT_ADVISORY">GRANT_ADVISORY</option>
                      <option value="TECH_CYBER">TECH_CYBER</option>
                    </select>
                    <input
                      type="email"
                      required
                      value={advEmail}
                      onChange={(e) => setAdvEmail(e.target.value)}
                      placeholder="Contact Email *"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                    <textarea
                      required
                      rows={2}
                      value={advBio}
                      onChange={(e) => setAdvBio(e.target.value)}
                      placeholder="Practice bio (min 10 chars) *"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                    <input
                      type="text"
                      required
                      value={advBenefit}
                      onChange={(e) => setAdvBenefit(e.target.value)}
                      placeholder="QTCCI Member Benefit (e.g. Free 30m call) *"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                  </>
                )}

                {vaultKind === "perk" && (
                  <>
                    <input
                      type="text"
                      required
                      value={perkPartner}
                      onChange={(e) => setPerkPartner(e.target.value)}
                      placeholder="Partner Company *"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                    <select
                      value={perkCategory}
                      onChange={(e) => setPerkCategory(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
                    >
                      <option value="LEGAL_TAX">LEGAL_TAX</option>
                      <option value="TECH_CLOUD">TECH_CLOUD</option>
                      <option value="TRAVEL_LOGISTICS">TRAVEL_LOGISTICS</option>
                      <option value="EVENTS_WORKSPACE">EVENTS_WORKSPACE</option>
                      <option value="TRANSLATION">TRANSLATION</option>
                      <option value="DELEGATIONS">DELEGATIONS</option>
                    </select>
                    <input
                      type="text"
                      required
                      value={perkTitle}
                      onChange={(e) => setPerkTitle(e.target.value)}
                      placeholder="Perk Headline *"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        required
                        value={perkBadge}
                        onChange={(e) => setPerkBadge(e.target.value)}
                        placeholder="Badge (15% OFF) *"
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm"
                      />
                      <input
                        type="text"
                        required
                        value={perkCode}
                        onChange={(e) => setPerkCode(e.target.value)}
                        placeholder="Code (QTCCI-...) *"
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-mono-data"
                      />
                    </div>
                    <textarea
                      required
                      rows={2}
                      value={perkDesc}
                      onChange={(e) => setPerkDesc(e.target.value)}
                      placeholder="Perk description (min 10 chars) *"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                  </>
                )}

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-[#0B1F3A] text-white text-sm font-semibold cursor-pointer"
                >
                  Publish to Members Vault
                </button>
              </form>
            </div>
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
