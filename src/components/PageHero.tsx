"use client";

import React from "react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function PageHero({ eyebrow, title, subtitle }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#0B1F3A] text-white py-16 sm:py-20 border-b border-[#C89B3C]/30">
      <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(circle_at_top_right,#C89B3C_0%,transparent_45%),radial-gradient(circle_at_bottom_left,#C8102E_0%,transparent_45%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-[#C89B3C]/40 text-xs font-semibold uppercase tracking-widest text-[#F3E8CE] mb-4">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C8102E]" />
          {eyebrow}
        </div>
        <h1 className="font-serif-display text-4xl sm:text-5xl font-bold tracking-tight text-white max-w-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
