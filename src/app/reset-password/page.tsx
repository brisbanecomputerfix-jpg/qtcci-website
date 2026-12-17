"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, KeyRound } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

function ResetPasswordContent() {
  const { lang } = useLanguage();
  const isTr = lang === "tr";
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!token) {
      setError(
        isTr
          ? "Geçersiz veya eksik şifre sıfırlama bağlantısı."
          : "Missing or invalid password reset token."
      );
      return;
    }

    if (password.length < 8) {
      setError(
        isTr
          ? "Şifre en az 8 karakter olmalıdır."
          : "Password must be at least 8 characters."
      );
      return;
    }

    if (password !== confirmPassword) {
      setError(
        isTr ? "Şifreler eşleşmiyor." : "Passwords do not match."
      );
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to update password.");
      } else {
        setSuccess(true);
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
          src="/images/hero/istanbul-skyline.jpg"
          alt="Istanbul Skyline"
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
              {isTr ? "Yeni Şifre Belirle" : "Choose New Password"}
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              {isTr
                ? "QTCCI Üye Portalı hesabınız için yeni bir şifre oluşturun."
                : "Set a new password for your QTCCI Member Portal account."}
            </p>
          </div>

          {success ? (
            <div className="mt-6 rounded-xl bg-emerald-50 border border-emerald-200 p-5 text-sm text-emerald-900 space-y-4">
              <div className="flex items-center gap-2 font-semibold">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                {isTr ? "Şifreniz Güncellendi" : "Password Updated"}
              </div>
              <p className="text-xs text-emerald-800">
                {isTr
                  ? "Artık yeni şifrenizle Üye Portalına giriş yapabilirsiniz."
                  : "You can now sign in to the QTCCI Member Portal with your new password."}
              </p>
              <Link
                href="/login"
                className="block w-full text-center py-2.5 rounded-xl bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#132B4C] transition"
              >
                {isTr ? "Giriş Sayfasına Git →" : "Sign In Now →"}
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
                  {isTr ? "Yeni Şifre (en az 8 karakter)" : "New Password (min 8 chars)"}
                </label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  {isTr ? "Yeni Şifre (Tekrar)" : "Confirm New Password"}
                </label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#C8102E] hover:bg-[#9E0B23] text-white text-sm font-semibold transition cursor-pointer disabled:opacity-60"
              >
                <KeyRound className="w-4 h-4" />
                {loading
                  ? isTr
                    ? "Kaydediliyor..."
                    : "Updating Password..."
                  : isTr
                  ? "Şifreyi Güncelle"
                  : "Update Password"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center">Loading...</div>}>
      <ResetPasswordContent />
    </Suspense>
  );
}
