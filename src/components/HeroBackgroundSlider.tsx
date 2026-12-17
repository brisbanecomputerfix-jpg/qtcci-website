"use client";

import React, { useEffect, useState } from "react";

export interface SliderImage {
  src: string;
  alt: string;
  labelEn?: string;
  labelTr?: string;
}

interface HeroBackgroundSliderProps {
  slides: SliderImage[];
  intervalMs?: number;
  activeIndex?: number;
  onIndexChange?: (idx: number) => void;
  paused?: boolean;
  overlayClassName?: string;
  kenBurns?: boolean;
}

export function HeroBackgroundSlider({
  slides,
  intervalMs = 5500,
  activeIndex,
  onIndexChange,
  paused = false,
  overlayClassName = "bg-gradient-to-r from-[#0B1F3A]/82 via-[#0B1F3A]/55 to-[#0B1F3A]/35",
  kenBurns = true,
}: HeroBackgroundSliderProps) {
  const [internalIndex, setInternalIndex] = useState(0);
  const isControlled = activeIndex !== undefined;
  const currentIndex = isControlled
    ? activeIndex % Math.max(slides.length, 1)
    : internalIndex % Math.max(slides.length, 1);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const timer = setInterval(() => {
      const next = (currentIndex + 1) % slides.length;
      if (!isControlled) {
        setInternalIndex(next);
      }
      onIndexChange?.(next);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [paused, slides.length, intervalMs, currentIndex, isControlled, onIndexChange]);

  if (slides.length === 0) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      {slides.map((slide, idx) => {
        const isActive = idx === currentIndex;
        return (
          <div
            key={`${slide.src}-${idx}`}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? "opacity-100 z-0" : "opacity-0 z-0"
            }`}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              loading={idx === 0 ? "eager" : "lazy"}
              decoding="async"
              className={`w-full h-full object-cover object-center ${
                kenBurns && isActive ? "animate-hero-kenburns" : ""
              }`}
            />
          </div>
        );
      })}
      <div className={`absolute inset-0 ${overlayClassName}`} />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/75 via-transparent to-[#0B1F3A]/25" />
    </div>
  );
}
