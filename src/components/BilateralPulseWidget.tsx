"use client";

import React, { useEffect, useState } from "react";
import { ArrowLeftRight, Clock, Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export function BilateralPulseWidget() {
  const { t, lang } = useLanguage();
  const [brisbaneTime, setBrisbaneTime] = useState("--:--");
  const [istanbulTime, setIstanbulTime] = useState("--:--");
  const [rate, setRate] = useState<number>(22.85);
  const [audInput, setAudInput] = useState("1000");

  useEffect(() => {
    const updateClocks = () => {
      const now = new Date();
      setBrisbaneTime(
        new Intl.DateTimeFormat("en-AU", {
          timeZone: "Australia/Brisbane",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(now)
      );
      setIstanbulTime(
        new Intl.DateTimeFormat("en-AU", {
          timeZone: "Europe/Istanbul",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(now)
      );
    };
    updateClocks();
    const id = setInterval(updateClocks, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    fetch("/api/exchange-rate")
      .then((r) => r.json())
      .then((d) => {
        if (d?.audToTry) setRate(Number(d.audToTry));
      })
      .catch(() => {});
  }, []);

  const audNum = parseFloat(audInput) || 0;
  const convertedTry = (audNum * rate).toLocaleString("en-AU", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <div className="rounded-2xl bg-[#0B1F3A]/78 backdrop-blur-md border border-[#C89B3C]/40 p-5 sm:p-6 shadow-2xl text-white">
      <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C89B3C] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            {t.hero.pulseCardTitle}
          </p>
          <p className="text-xs text-slate-300 mt-0.5">{t.hero.pulseCardSub}</p>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-white/10 text-[11px] font-mono-data text-amber-200 border border-white/10">
          AEST ⇄ TRT
        </span>
      </div>

      {/* Dual City Clocks */}
      <div className="grid grid-cols-2 gap-3 mt-4">
        <div className="rounded-xl bg-white/5 border border-white/10 p-3.5">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>{t.pulse.brisbane}</span>
            <Clock className="w-3.5 h-3.5 text-[#C89B3C]" />
          </div>
          <div className="mt-1 font-mono-data text-xl xl:text-2xl font-bold tracking-tight text-white">
            {brisbaneTime}
          </div>
          <div className="text-[11px] text-slate-400">UTC+10 · QLD</div>
        </div>

        <div className="rounded-xl bg-white/5 border border-white/10 p-3.5">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>{t.pulse.istanbul}</span>
            <Clock className="w-3.5 h-3.5 text-[#C8102E]" />
          </div>
          <div className="mt-1 font-mono-data text-xl xl:text-2xl font-bold tracking-tight text-white">
            {istanbulTime}
          </div>
          <div className="text-[11px] text-slate-400">UTC+3 · Türkiye</div>
        </div>
      </div>

      {/* Quick Converter */}
      <div className="mt-4 rounded-xl bg-white/10 border border-white/15 p-4">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="font-semibold text-amber-100 flex items-center gap-1.5">
            <ArrowLeftRight className="w-3.5 h-3.5 text-[#C89B3C]" />
            1 AUD = {rate.toFixed(4)} TRY
          </span>
          <span className="text-[11px] text-slate-300">
            {lang === "tr" ? "Anlık Çeviri" : "Live Calculator"}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-center">
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
              AUD
            </span>
            <input
              type="number"
              min="0"
              value={audInput}
              onChange={(e) => setAudInput(e.target.value)}
              className="w-full pl-12 pr-3 py-2 rounded-lg bg-[#0B1F3A] border border-white/20 font-mono-data text-sm text-white focus:outline-none focus:border-[#C89B3C]"
            />
          </div>
          <div className="rounded-lg bg-[#0B1F3A]/80 border border-[#C89B3C]/30 px-3 py-2 flex items-center justify-between">
            <span className="text-xs text-slate-400">TRY</span>
            <span className="font-mono-data font-bold text-sm text-[#F3E8CE]">
              ₺ {convertedTry}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
