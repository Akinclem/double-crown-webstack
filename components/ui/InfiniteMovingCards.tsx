"use client";

import React, { useEffect, useState } from "react";
import { Star, Quote, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface Testimonial {
  quote: string;
  name: string;
  relation: string;
  rating: number;
}

interface InfiniteMovingCardsProps {
  items: Testimonial[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
}

const CARD_THEMES = [
  {
    name: "blue",
    lipGradient: "from-[#004aad] to-[#2563eb]",
    podBg: "bg-gradient-to-br from-[#0056cc] to-[#004aad] text-white shadow-[inset_2px_2px_4px_rgba(255,255,255,0.5),0_8px_18px_rgba(0,74,173,0.32)]",
    quoteColor: "text-[#004aad]/25 group-hover:text-[#004aad]",
    badgeBg: "bg-blue-50 border-blue-200 text-[#004aad]",
    badgeText: "Verified Care Feedback",
    hoverBorder: "hover:border-blue-300",
    hoverShadow: "hover:shadow-[0_20px_45px_-10px_rgba(0,74,173,0.18)]",
    accentGlow: "bg-blue-500/10 group-hover:bg-blue-500/15",
  },
  {
    name: "red",
    lipGradient: "from-[#e61937] to-[#ff3355]",
    podBg: "bg-gradient-to-br from-[#ff2a4a] to-[#e61937] text-white shadow-[inset_2px_2px_4px_rgba(255,255,255,0.5),0_8px_18px_rgba(230,25,55,0.32)]",
    quoteColor: "text-[#e61937]/25 group-hover:text-[#e61937]",
    badgeBg: "bg-red-50 border-red-200 text-[#e61937]",
    badgeText: "Family Reassurance",
    hoverBorder: "hover:border-red-300",
    hoverShadow: "hover:shadow-[0_20px_45px_-10px_rgba(230,25,55,0.18)]",
    accentGlow: "bg-rose-500/10 group-hover:bg-rose-500/15",
  },
  {
    name: "yellow",
    lipGradient: "from-[#d97706] to-[#fbbf24]",
    podBg: "bg-gradient-to-br from-[#f59e0b] to-[#d97706] text-white shadow-[inset_2px_2px_4px_rgba(255,255,255,0.6),0_8px_18px_rgba(245,158,11,0.35)]",
    quoteColor: "text-[#d97706]/25 group-hover:text-[#d97706]",
    badgeBg: "bg-amber-50 border-amber-200 text-[#b45309]",
    badgeText: "5-Star Quality Standard",
    hoverBorder: "hover:border-amber-300",
    hoverShadow: "hover:shadow-[0_20px_45px_-10px_rgba(245,158,11,0.2)]",
    accentGlow: "bg-amber-500/10 group-hover:bg-amber-500/15",
  },
];

export function InfiniteMovingCards({
  items,
  direction = "left",
  speed = "normal",
  pauseOnHover = true,
}: InfiniteMovingCardsProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const scrollerRef = React.useRef<HTMLDivElement>(null);

  const normalizedItems = React.useMemo(() => {
    if (items.length === 0) return [];
    if (items.length >= 4) return items;
    const repeats = Math.ceil(4 / items.length);
    return Array.from({ length: repeats }, () => items).flat();
  }, [items]);

  useEffect(() => {
    addAnimation();
  }, [normalizedItems]);

  const [start, setStart] = useState(false);

  function addAnimation() {
    if (containerRef.current && scrollerRef.current) {
      const scrollerContent = Array.from(scrollerRef.current.children);

      // Duplicate each item to allow smooth looping
      scrollerContent.forEach((item) => {
        const duplicatedItem = item.cloneNode(true);
        if (scrollerRef.current) {
          scrollerRef.current.appendChild(duplicatedItem);
        }
      });

      getDirection();
      getSpeed();
      setStart(true);
    }
  }

  const getDirection = () => {
    if (containerRef.current) {
      if (direction === "left") {
        containerRef.current.style.setProperty(
          "--animation-direction",
          "forwards"
        );
      } else {
        containerRef.current.style.setProperty(
          "--animation-direction",
          "reverse"
        );
      }
    }
  };

  const getSpeed = () => {
    if (containerRef.current) {
      if (speed === "fast") {
        containerRef.current.style.setProperty("--animation-duration", "20s");
      } else if (speed === "normal") {
        containerRef.current.style.setProperty("--animation-duration", "40s");
      } else {
        containerRef.current.style.setProperty("--animation-duration", "80s");
      }
    }
  };

  return (
    <div
      ref={containerRef}
      className="scroller relative z-20 max-w-7xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
    >
      <div
        ref={scrollerRef}
        className={`flex min-w-full shrink-0 gap-6 py-4 w-max flex-nowrap ${
          start ? "animate-marquee" : ""
        } ${direction === "right" ? "animate-marquee-reverse" : ""} ${
          pauseOnHover ? "hover:[animation-play-state:paused]" : ""
        }`}
        style={{
          animationDuration: "var(--animation-duration, 40s)",
        }}
      >
        {normalizedItems.map((item, idx) => {
          const theme = CARD_THEMES[idx % CARD_THEMES.length];
          return (
            <div
              className={cn(
                "w-[360px] md:w-[440px] max-w-full relative rounded-3xl border border-slate-100 flex-shrink-0 p-7 md:p-8 bg-white transition-all duration-300 group overflow-hidden",
                "shadow-[inset_3px_3px_6px_rgba(255,255,255,1),0_14px_34px_-8px_rgba(0,0,0,0.06),0_2px_8px_rgba(0,0,0,0.02)]",
                theme.hoverBorder,
                theme.hoverShadow
              )}
              key={item.name + idx}
            >
              {/* 3D Top Accent Lip */}
              <div className={cn("absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r", theme.lipGradient)} />

              {/* Ambient radial glow inside card */}
              <div className={cn("absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl transition-all duration-300 pointer-events-none", theme.accentGlow)} />

              <div className="flex items-center justify-between gap-3 mb-4">
                <span className={cn("inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold border", theme.badgeBg)}>
                  <CheckCircle2 className="h-3 w-3" />
                  {theme.badgeText}
                </span>
                <Quote className={cn("h-7 w-7 transition-colors duration-300 shrink-0", theme.quoteColor)} />
              </div>

              {/* 5-Star Rating */}
              <div className="flex gap-1 mb-4 text-[#f59e0b]">
                {[...Array(item.rating)].map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-[#f59e0b] drop-shadow-[0_1px_3px_rgba(245,158,11,0.4)]" />
                ))}
              </div>

              {/* Quote text */}
              <blockquote>
                <p className="relative z-10 text-slate-700 leading-relaxed text-[14px] md:text-[15px] font-medium text-justify font-body">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </blockquote>

              {/* Reviewer info with 3D Clay Avatar Pod */}
              <div className="relative z-10 mt-6 pt-4 border-t border-slate-100 flex items-center gap-3.5">
                <div className={cn("h-11 w-11 rounded-2xl flex items-center justify-center font-bold text-sm select-none shrink-0 transition-transform duration-300 group-hover:scale-105", theme.podBg)}>
                  {item.name[0]}
                </div>
                <div>
                  <p className="font-display font-bold text-slate-900 text-sm md:text-base leading-snug">
                    {item.name}
                  </p>
                  <p className="text-xs font-semibold text-slate-500 mt-0.5">
                    {item.relation}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
