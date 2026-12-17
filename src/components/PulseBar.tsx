"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowLeftRight, Clock, Globe2, TrendingUp } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

interface ExchangeRateData {
  audToTry: number;
  tryToAud: number;
  updatedAt: string;
  source: string;
}

function getCityTimeInfo(timeZone: string) {
  const now = new Date();
  const timeStr = new Intl.DateTimeFormat("en-AU", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(now);

  const hourNum = Number(
    new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour: "numeric",
      hour12: false,
    }).format(now)
  );
  const weekday = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
  }).format(now);

  const isWeekend = weekday === "Sat" || weekday === "Sun";
  const isOpen = !isWeekend && hourNum >= 9 && hourNum < 17;

  return { timeStr, isOpen };
}

export function PulseBar() {
  const { lang, setLang, t } = useLanguage();
  const [brisbane, setBrisbane] = useState({ timeStr: "--:--:--", isOpen: false });
  const [istanbul, setIstanbul] = useState({ timeStr: "--:--:--", isOpen: false });
  const [fx, setFx] = useState<ExchangeRateData | null>(null);
  const [converterOpen, setConverterOpen] = useState(false);
  const [audAmount, setAudAmount] = useState("100");
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tick = () => {
      setBrisbane(getCityTimeInfo("Australia/Brisbane"));
      setIstanbul(getCityTimeInfo("Europe/Istanbul"));
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    fetch("/api/exchange-rate")
      .then((r) => r.json())
      .then((d) => setFx(d))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setConverterOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const audVal = parseFloat(audAmount) || 0;
  const tryVal = fx ? (audVal * fx.audToTry).toFixed(2) : "—";
  const overlapActive = brisbane.isOpen && istanbul.isOpen;

  return (
    <div className="no-print relative z-50 bg-[#0B1F3A] text-slate-200 border-b border-white/10 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
        {/* Dual Clocks */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-4">
          <div className="flex items-center gap-1.5">
            <span
              className={`h-2 w-2 rounded-full ${
                brisbane.isOpen ? "bg-emerald-400" : "bg-amber-400/70"
              }`}
            />
            <span className="text-slate-400">
              {t.pulse.brisbane}
              <span className="hidden sm:inline"> (AEST)</span>
            </span>
            <span className="font-mono-data font-medium text-white">
              {brisbane.timeStr}
            </span>
            <span className="hidden xl:inline text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-slate-300">
              {brisbane.isOpen ? t.pulse.open : t.pulse.closed}
            </span>
          </div>

          <span className="text-white/20">|</span>

          <div className="flex items-center gap-1.5">
            <span
              className={`h-2 w-2 rounded-full ${
                istanbul.isOpen ? "bg-emerald-400" : "bg-amber-400/70"
              }`}
            />
            <span className="text-slate-400">
              {t.pulse.istanbul}
              <span className="hidden sm:inline"> (TRT)</span>
            </span>
            <span className="font-mono-data font-medium text-white">
              {istanbul.timeStr}
            </span>
            <span className="hidden xl:inline text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-slate-300">
              {istanbul.isOpen ? t.pulse.open : t.pulse.closed}
            </span>
          </div>

          <span
            className={`hidden xl:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium border ${
              overlapActive
                ? "bg-emerald-500/15 text-emerald-300 border-emerald-400/30"
                : "bg-white/5 text-slate-300 border-white/10"
            }`}
          >
            <Clock className="w-3 h-3" />
            {overlapActive ? t.pulse.overlapYes : t.pulse.overlapNo}
          </span>
        </div>

        {/* FX Pill + Language Switcher */}
        <div className="flex items-center gap-3">
          <div className="relative" ref={popoverRef}>
            <button
              type="button"
              onClick={() => setConverterOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#132B4C] hover:bg-[#1a3a66] border border-[#C89B3C]/40 text-amber-100 transition cursor-pointer"
              title={t.pulse.converterTitle}
            >
              <TrendingUp className="w-3.5 h-3.5 text-[#C89B3C]" />
              <span className="font-mono-data font-medium">
                1 AUD = {fx ? fx.audToTry.toFixed(2) : "..."} TRY
              </span>
            </button>

            {converterOpen && (
              <div className="absolute right-0 mt-2 w-72 rounded-xl bg-white text-slate-800 shadow-2xl border border-slate-200 p-4 z-50">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-semibold text-xs uppercase tracking-wider text-[#0B1F3A]">
                    {t.pulse.converterTitle}
                  </span>
                  <ArrowLeftRight className="w-4 h-4 text-[#C8102E]" />
                </div>
                <div className="space-y-2.5">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">
                      {t.pulse.amountAud}
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={audAmount}
                      onChange={(e) => setAudAmount(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 font-mono-data text-sm focus:outline-none focus:ring-2 focus:ring-[#0B1F3A]"
                    />
                  </div>
                  <div className="rounded-lg bg-[#FAF9F6] border border-slate-200 px-3 py-2 flex items-center justify-between">
                    <span className="text-xs text-slate-500">{t.pulse.amountTry}</span>
                    <span className="font-mono-data font-bold text-base text-[#0B1F3A]">
                      ₺ {tryVal}
                    </span>
                  </div>
                  {fx && (
                    <p className="text-[10px] text-slate-400 leading-tight">
                      {t.pulse.rateSource}: {fx.source}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Bilingual EN / TR Toggle */}
          <div
            className="inline-flex items-center rounded-full bg-white/10 p-0.5 border border-white/15"
            role="group"
            aria-label="Language switcher"
          >
            <Globe2 className="w-3.5 h-3.5 text-[#C89B3C] ml-1.5 mr-1 hidden sm:block" />
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-2 py-0.5 rounded-full text-[11px] font-semibold transition cursor-pointer ${
                lang === "en"
                  ? "bg-[#C8102E] text-white shadow-sm"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("tr")}
              className={`px-2 py-0.5 rounded-full text-[11px] font-semibold transition cursor-pointer ${
                lang === "tr"
                  ? "bg-[#C8102E] text-white shadow-sm"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              TR
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
