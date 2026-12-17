"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

interface InquiryFormProps {
  source: "CONTACT" | "SEMINAR" | "SERVICE";
  subjectOptions?: string[];
  defaultSubject?: string;
  showPhone?: boolean;
  title: string;
  subtitle?: string;
}

export function InquiryForm({
  source,
  subjectOptions,
  defaultSubject = "",
  showPhone = false,
  title,
  subtitle,
}: InquiryFormProps) {
  const { lang } = useLanguage();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState(
    defaultSubject || (subjectOptions?.[0] ?? "")
  );

  useEffect(() => {
    if (defaultSubject) {
      setSubject(defaultSubject);
    }
  }, [defaultSubject]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source,
          fullName,
          email,
          phone: showPhone ? phone : undefined,
          subject,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit form.");
      } else {
        setSubmitted(true);
        setFullName("");
        setEmail("");
        setPhone("");
        setMessage("");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
      <h3 className="font-serif-display text-2xl font-bold text-[#0B1F3A]">
        {title}
      </h3>
      {subtitle && (
        <p className="mt-1.5 text-sm text-slate-600">{subtitle}</p>
      )}

      {submitted ? (
        <div className="mt-6 rounded-xl bg-emerald-50 border border-emerald-200 p-6 text-emerald-900">
          <div className="flex items-center gap-2.5 font-semibold">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            {lang === "tr"
              ? "Mesajınız QTCCI Sekreterliğine iletildi."
              : "Thank you — your inquiry has been logged with the QTCCI Secretariat."}
          </div>
          <p className="mt-2 text-sm text-emerald-800">
            {lang === "tr"
              ? "Ekibimiz en kısa sürede sizinle iletişime geçecektir."
              : "Our team will review your request and respond shortly."}
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-4 text-xs font-semibold underline text-emerald-700 cursor-pointer"
          >
            {lang === "tr" ? "Yeni mesaj gönder" : "Send another inquiry"}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error && (
            <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                {lang === "tr" ? "Ad Soyad" : "Full Name"} *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={lang === "tr" ? "Adınız Soyadınız" : "Your full name"}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                {lang === "tr" ? "E-posta" : "Email"} *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com.au"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]"
              />
            </div>
          </div>

          <div className={`grid grid-cols-1 ${showPhone ? "sm:grid-cols-2" : ""} gap-4`}>
            {showPhone && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  {lang === "tr" ? "Telefon" : "Phone"}
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+61 4XX XXX XXX"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                {lang === "tr" ? "Konu" : "Subject"} *
              </label>
              {subjectOptions ? (
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]"
                >
                  {subjectOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={lang === "tr" ? "Konu başlığı" : "How can we help?"}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]"
                />
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              {lang === "tr" ? "Mesaj / Notlar" : "Message / Comments"} *
            </label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                lang === "tr"
                  ? "Detayları paylaşın..."
                  : "Share your inquiry or business goals..."
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#C8102E] hover:bg-[#9E0B23] text-white text-sm font-semibold transition disabled:opacity-60 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            {submitting
              ? lang === "tr"
                ? "Gönderiliyor..."
                : "Submitting..."
              : lang === "tr"
              ? "Gönder"
              : "Submit Inquiry"}
          </button>
        </form>
      )}
    </div>
  );
}
