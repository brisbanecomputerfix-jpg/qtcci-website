"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { QTCCI_ACTIVITIES } from "@/data/siteContent";
import { useLanguage } from "./LanguageProvider";

interface MembershipApplyFormProps {
  selectedTier: "CORPORATE" | "INDIVIDUAL" | "STUDENT";
  onTierChange: (tier: "CORPORATE" | "INDIVIDUAL" | "STUDENT") => void;
}

export function MembershipApplyForm({
  selectedTier,
  onTierChange,
}: MembershipApplyFormProps) {
  const { lang } = useLanguage();
  const [salutation, setSalutation] = useState("Mr");
  const [fullName, setFullName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [email, setEmail] = useState("");
  const [mobilePhone, setMobilePhone] = useState("");
  const [workPhone, setWorkPhone] = useState("");
  const [address, setAddress] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [position, setPosition] = useState("");
  const [industry, setIndustry] = useState("");
  const [educationalInstitution, setEducationalInstitution] = useState("");
  const [educationalProgram, setEducationalProgram] = useState("");
  const [activities, setActivities] = useState<string[]>(["Networking events"]);
  const [otherActivity, setOtherActivity] = useState("");
  const [constitutionConsent, setConstitutionConsent] = useState(false);
  const [portalPassword, setPortalPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    id: string;
    accountCreated: boolean;
  } | null>(null);

  function toggleActivity(act: string) {
    setActivities((prev) =>
      prev.includes(act) ? prev.filter((x) => x !== act) : [...prev, act]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/membership/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tier: selectedTier,
          salutation,
          fullName,
          birthDate,
          email,
          mobilePhone,
          workPhone,
          address,
          companyName,
          position,
          industry,
          educationalInstitution,
          educationalProgram,
          activities,
          otherActivity,
          constitutionConsent,
          portalPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Application failed.");
      } else {
        setResult({
          id: data.application.id,
          accountCreated: Boolean(data.accountCreated),
        });
      }
    } catch {
      setError("Network error while submitting application.");
    } finally {
      setSubmitting(false);
    }
  }

  if (result) {
    return (
      <div className="bg-white rounded-2xl border border-emerald-200 p-8 shadow-sm">
        <div className="flex items-center gap-3 text-emerald-700 font-bold text-lg">
          <CheckCircle2 className="w-6 h-6" />
          {lang === "tr"
            ? "Üyelik Başvurunuz Alındı"
            : "Membership Application Submitted"}
        </div>
        <p className="mt-3 text-sm text-slate-600 leading-relaxed">
          {lang === "tr"
            ? "Başvurunuz QTCCI Yönetim Kurulu incelemesine iletilmiştir. Onay sonrası üyelik numaranız ve dijital üye kartınız aktif edilecektir."
            : "Your application has been queued for QTCCI Board review under the QTCCI Constitution. Once approved, your member number and Digital Member Card will be activated."}
        </p>
        <div className="mt-4 rounded-xl bg-[#FAF9F6] border border-slate-200 px-4 py-3 text-xs font-mono-data text-slate-700">
          Application Ref: {result.id}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          {result.accountCreated && (
            <Link
              href="/portal"
              className="px-5 py-2.5 rounded-xl bg-[#0B1F3A] text-white text-sm font-semibold"
            >
              Open Member Portal →
            </Link>
          )}
          <button
            type="button"
            onClick={() => setResult(null)}
            className="px-5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold cursor-pointer"
          >
            Submit Another Application
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
            {lang === "tr"
              ? "Çevrimiçi Üyelik Başvuru Formu"
              : "Online Membership Application"}
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            {lang === "tr"
              ? "Resmi V2 başvuru formu alanlarıyla birebir uyumludur."
              : "Mirrors all official QTCCI V2 application form fields."}
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-slate-100 p-1">
          {(["CORPORATE", "INDIVIDUAL", "STUDENT"] as const).map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => onTierChange(tier)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                selectedTier === tier
                  ? "bg-[#0B1F3A] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tier}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Personal Details */}
      <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
        <div className="sm:col-span-1">
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            Salutation
          </label>
          <select
            value={salutation}
            onChange={(e) => setSalutation(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
          >
            <option>Mr</option>
            <option>Ms</option>
            <option>Mrs</option>
            <option>Dr</option>
          </select>
        </div>
        <div className="sm:col-span-3">
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            Birth Date
          </label>
          <input
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
          />
        </div>
      </div>

      {/* Contact Details */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            Email Address *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            Mobile Phone *
          </label>
          <input
            type="tel"
            required
            value={mobilePhone}
            onChange={(e) => setMobilePhone(e.target.value)}
            placeholder="+61 4XX XXX XXX"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            Work Phone
          </label>
          <input
            type="tel"
            value={workPhone}
            onChange={(e) => setWorkPhone(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-600 mb-1">
          Address *
        </label>
        <input
          type="text"
          required
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Street, Suburb, State, Postcode"
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
        />
      </div>

      {/* Tier-Specific Fields */}
      {selectedTier === "STUDENT" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Educational Institution *
            </label>
            <input
              type="text"
              required
              value={educationalInstitution}
              onChange={(e) => setEducationalInstitution(e.target.value)}
              placeholder="e.g. University of Queensland / QUT"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Educational Program *
            </label>
            <input
              type="text"
              required
              value={educationalProgram}
              onChange={(e) => setEducationalProgram(e.target.value)}
              placeholder="e.g. Bachelor of Commerce"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              {selectedTier === "CORPORATE"
                ? "Company Name *"
                : "Business Name (Optional)"}
            </label>
            <input
              type="text"
              required={selectedTier === "CORPORATE"}
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Position / Role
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
              Industry *
            </label>
            <input
              type="text"
              required
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              placeholder="e.g. Construction, AgriTech, Law"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>
        </div>
      )}

      {/* Activities & Interests */}
      <div className="rounded-xl bg-[#FAF9F6] border border-slate-200 p-4 space-y-3">
        <div className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
          Activities &amp; Interests
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
          {QTCCI_ACTIVITIES.map((act) => (
            <label key={act.id} className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={activities.includes(act.id)}
                onChange={() => toggleActivity(act.id)}
                className="rounded text-[#C8102E]"
              />
              <span className="text-slate-700 text-xs sm:text-sm">
                {lang === "tr" ? act.tr : act.en}
              </span>
            </label>
          ))}
        </div>
        <input
          type="text"
          value={otherActivity}
          onChange={(e) => setOtherActivity(e.target.value)}
          placeholder="Other interests (please specify)"
          className="w-full px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-xs"
        />
      </div>

      {/* Optional Portal Password */}
      <div>
        <label className="block text-xs font-semibold text-slate-600 mb-1">
          Create Member Portal Password (Optional — min 8 chars to track status online)
        </label>
        <input
          type="password"
          value={portalPassword}
          onChange={(e) => setPortalPassword(e.target.value)}
          placeholder="Leave blank if applying without portal login"
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
        />
      </div>

      {/* Consent */}
      <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer">
        <input
          type="checkbox"
          required
          checked={constitutionConsent}
          onChange={(e) => setConstitutionConsent(e.target.checked)}
          className="mt-0.5 rounded text-[#C8102E]"
        />
        <span>
          By submitting this form, I accept all terms and conditions listed in the
          QTCCI Constitution and acknowledge that membership is subject to Board
          approval.
        </span>
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#C8102E] hover:bg-[#9E0B23] text-white font-semibold text-sm transition cursor-pointer disabled:opacity-60"
      >
        {submitting
          ? "Submitting Application..."
          : `Submit ${selectedTier} Application`}
      </button>
    </form>
  );
}
