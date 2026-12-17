"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Mail } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export default function ForgotPasswordPage() {
  const { lang } = useLanguage();
  const isTr = lang === "tr";
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to send reset link.");
      } else {
        setSubmittedMsg(
          isTr
            ? "Bu e-posta adresine kayıtlı bir hesap varsa şifre sıfırlama bağlantısı gönderildi."
            : data.message
        );
      }
    } catch {
      setError(
        isTr
          ? "Ağ hatası oluştu. Lütfen tekrar deneyin."
          : "Network error. Please try again."
      );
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
            <div className="h-24 w-24 mx-auto rounded-full bg-white overflow-hidden ring-2 ring-[#C89B3C] shadow-md">
              <img
                src="/images/brand/qtcci-logo.png"
                alt="QTCCI Logo"
                className="h-full w-full rounded-full object-contain scale-[1.12]"
              />
            </div>
            <h1 className="mt-4 font-serif-display text-3xl font-bold text-[#0B1F3A]">
              {isTr ? "Şifre Sıfırlama" : "Reset Password"}
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              {isTr
                ? "Kayıtlı e-posta adresinizi girin; size 1 saat geçerli sıfırlama bağlantısı gönderelim."
                : "Enter your registered email and we will send you a 1-hour password reset link."}
            </p>
          </div>

          {submittedMsg ? (
            <div className="mt-6 rounded-xl bg-emerald-50 border border-emerald-200 p-5 text-sm text-emerald-900 space-y-3">
              <div className="flex items-center gap-2 font-semibold">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                {isTr ? "Talep Alındı" : "Check Your Email"}
              </div>
              <p className="text-xs leading-relaxed text-emerald-800">
                {submittedMsg}
              </p>
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A] hover:text-[#C8102E]"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                {isTr ? "Giriş Sayfasına Dön" : "Back to Sign In"}
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {error && (
                <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs text-red-700">
                  {error}
                </div>
              )}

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

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#C8102E] hover:bg-[#9E0B23] text-white text-sm font-semibold transition cursor-pointer disabled:opacity-60"
              >
                <Mail className="w-4 h-4" />
                {loading
                  ? isTr
                    ? "Gönderiliyor..."
                    : "Sending Reset Link..."
                  : isTr
                  ? "Sıfırlama Bağlantısı Gönder"
                  : "Send Reset Link"}
              </button>
            </form>
          )}

          <p className="mt-6 text-center text-xs text-slate-500">
            <Link
              href="/login"
              className="inline-flex items-center gap-1 font-semibold text-[#0B1F3A] hover:text-[#C8102E]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {isTr ? "Giriş ekranına dön" : "Return to Sign In"}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
