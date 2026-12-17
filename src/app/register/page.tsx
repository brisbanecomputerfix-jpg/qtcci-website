"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserPlus } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";

export default function RegisterPage() {
  const router = useRouter();
  const { refresh } = useAuth();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [membershipTier, setMembershipTier] = useState("INDIVIDUAL");
  const [companyName, setCompanyName] = useState("");
  const [industry, setIndustry] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName,
        email,
        password,
        membershipTier,
        companyName,
        industry,
      }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) {
      setError(data.error || "Registration failed.");
    } else {
      await refresh();
      router.push("/portal");
    }
  }

  return (
    <section className="relative overflow-hidden py-16 bg-[#0B1F3A] min-h-[75vh] flex items-center">
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/images/hero/istanbul-skyline.jpg"
          alt="Istanbul Skyline"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF9F6]/90 via-[#FAF9F6]/85 to-[#FAF9F6]/95" />
      </div>
      <div className="relative max-w-md w-full mx-auto px-4">
        <div className="bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200 shadow-lg p-8">
          <div className="h-24 w-24 mx-auto mb-4 rounded-full bg-white overflow-hidden ring-2 ring-[#C89B3C] shadow-md">
            <img
              src="/images/brand/qtcci-logo.png"
              alt="QTCCI Logo"
              className="h-full w-full rounded-full object-contain scale-[1.12]"
            />
          </div>
          <h1 className="font-serif-display text-3xl font-bold text-[#0B1F3A] text-center">
            Create Member Account
          </h1>
          <p className="mt-1 text-xs text-slate-500 text-center">
            New accounts start as Pending until approved by the QTCCI Board.
          </p>

          {error && (
            <div className="mt-4 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Full Name *"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address *"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password (min 8 characters) *"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
            <select
              value={membershipTier}
              onChange={(e) => setMembershipTier(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
            >
              <option value="CORPORATE">Corporate ($500/yr)</option>
              <option value="INDIVIDUAL">Individual ($100/yr)</option>
              <option value="STUDENT">Student (Free)</option>
            </select>
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Company / University (Optional)"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
            <input
              type="text"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              placeholder="Industry / Study Area (Optional)"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#C8102E] hover:bg-[#9E0B23] text-white text-sm font-semibold cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              {loading ? "Creating Account..." : "Register"}
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-slate-500">
            Already registered?{" "}
            <Link href="/login" className="font-semibold text-[#0B1F3A] underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
