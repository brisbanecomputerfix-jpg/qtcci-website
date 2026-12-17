"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { KeyRound, LogIn } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { useLanguage } from "@/components/LanguageProvider";

const SHOW_DEMO_ACCOUNTS =
  process.env.NEXT_PUBLIC_ENABLE_DEMO_LOGIN === "true";

function safeNextPath(rawNext: string | null): string | null {
  if (!rawNext) return null;
  if (!rawNext.startsWith("/") || rawNext.startsWith("//")) return null;
  return rawNext;
}

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = safeNextPath(searchParams.get("next"));
  const { refresh } = useAuth();
  const { lang } = useLanguage();
  const isTr = lang === "tr";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submitLogin(targetEmail: string, targetPassword: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: targetEmail, password: targetPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Sign in failed.");
      } else {
        await refresh();
        if (nextPath) {
          router.push(nextPath);
        } else {
          router.push(data.user.role === "ADMIN" ? "/admin" : "/portal");
        }
      }
    } catch {
      setError("Network error during login.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="relative overflow-hidden py-16 sm:py-24 bg-[#0B1F3A] min-h-[75vh] flex items-center">
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/images/hero/brisbane-skyline.webp"
          alt="Brisbane Skyline"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF9F6]/90 via-[#FAF9F6]/85 to-[#FAF9F6]/95" />
      </div>
      <div className="relative max-w-md w-full mx-auto px-4">
        <div className="bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200 shadow-lg p-8">
          <div className="text-center">
            <div className="h-28 w-28 mx-auto rounded-full bg-white overflow-hidden ring-2 ring-[#C89B3C] shadow-md">
              <img
                src="/images/brand/qtcci-logo.png"
                alt="QTCCI Logo"
                className="h-full w-full rounded-full object-contain scale-[1.12]"
              />
            </div>
            <h1 className="mt-4 font-serif-display text-3xl font-bold text-[#0B1F3A]">
              {isTr ? "Üye Portalı Girişi" : "Member Portal Sign In"}
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              {isTr
                ? "Dijital Üye Kartınıza, Özel Kasanıza ve Ticaret Panosuna erişin"
                : "Access your Digital Member Card, Vault & Trade Board"}
            </p>
          </div>

          {error && (
            <div className="mt-5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs text-red-700">
              {error}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitLogin(email, password);
            }}
            className="mt-6 space-y-4"
          >
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                {isTr ? "E-posta Adresi" : "Email Address"}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com.au"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-slate-600">
                  {isTr ? "Şifre" : "Password"}
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs font-semibold text-[#C8102E] hover:underline"
                >
                  {isTr ? "Şifremi unuttum?" : "Forgot password?"}
                </Link>
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#0B1F3A] hover:bg-[#132B4C] text-white text-sm font-semibold transition cursor-pointer disabled:opacity-60"
            >
              <LogIn className="w-4 h-4 text-[#C89B3C]" />
              {loading
                ? isTr
                  ? "Giriş yapılıyor..."
                  : "Signing in..."
                : isTr
                ? "Giriş Yap"
                : "Sign In"}
            </button>
          </form>

          {SHOW_DEMO_ACCOUNTS && (
            <div className="mt-6 rounded-xl bg-[#FAF9F6] border border-slate-200 p-4 space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#0B1F3A]">
                <KeyRound className="w-3.5 h-3.5 text-[#C89B3C]" />
                Demo Accounts (Local Development Only)
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEmail("member@qtcci.org.au");
                    setPassword("QtcciMember2026!");
                  }}
                  className="px-3 py-2 rounded-lg bg-white border border-slate-300 hover:border-[#0B1F3A] text-xs font-semibold text-[#0B1F3A] cursor-pointer"
                >
                  Fill Member Demo
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEmail("admin@qtcci.org.au");
                    setPassword("QtcciAdmin2026!");
                  }}
                  className="px-3 py-2 rounded-lg bg-[#F3E8CE] border border-[#C89B3C]/40 hover:bg-[#ebd9ad] text-xs font-semibold text-[#0B1F3A] cursor-pointer"
                >
                  Fill Admin Demo
                </button>
              </div>
            </div>
          )}

          <p className="mt-6 text-center text-xs text-slate-500">
            {isTr ? "Henüz üye değil misiniz? " : "Not a member yet? "}
            <Link
              href="/membership#apply"
              className="font-semibold text-[#C8102E] hover:underline"
            >
              {isTr ? "Çevrimiçi Başvur" : "Apply Online"}
            </Link>{" "}
            {isTr ? "veya " : "or "}
            <Link
              href="/register"
              className="font-semibold text-[#0B1F3A] hover:underline"
            >
              {isTr ? "Portal Hesabı Oluştur" : "Create Portal Account"}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center text-slate-500">Loading...</div>}>
      <LoginFormContent />
    </Suspense>
  );
}
