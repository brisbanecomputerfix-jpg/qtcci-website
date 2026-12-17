"use client";

import React from "react";
import { HeroBackgroundSlider, SliderImage } from "./HeroBackgroundSlider";
import { HERO_SLIDES } from "@/data/siteContent";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  backgroundImages?: string[];
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  backgroundImage,
  backgroundImages,
}: PageHeroProps) {
  const slides: SliderImage[] =
    backgroundImages && backgroundImages.length > 0
      ? backgroundImages.map((src, idx) => ({
          src,
          alt: `${title} backdrop ${idx + 1}`,
        }))
      : backgroundImage
      ? [{ src: backgroundImage, alt: title }]
      : [HERO_SLIDES[0], HERO_SLIDES[1], HERO_SLIDES[5]].map((s) => ({
          src: s.src,
          alt: s.alt,
        }));

  return (
    <section className="relative overflow-hidden bg-[#0B1F3A] text-white py-14 sm:py-20 border-b border-[#C89B3C]/30">
      <HeroBackgroundSlider
        slides={slides}
        intervalMs={5000}
        overlayClassName="bg-gradient-to-r from-[#0B1F3A]/62 via-[#0B1F3A]/32 to-[#0B1F3A]/10"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B1F3A]/65 backdrop-blur-md border border-[#C89B3C]/45 text-xs font-semibold uppercase tracking-widest text-[#F3E8CE] mb-4">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C8102E]" />
          {eyebrow}
        </div>
        <h1 className="font-serif-display text-4xl sm:text-5xl font-bold tracking-tight text-white max-w-4xl [text-shadow:0_2px_12px_rgba(11,31,58,0.7)]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-base sm:text-lg text-slate-100 max-w-3xl leading-relaxed [text-shadow:0_2px_12px_rgba(11,31,58,0.7)]">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
