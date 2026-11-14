"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Shield,
  Heart,
  Clock,
  Users,
  Award,
  ArrowRight,
  Sparkles,
  HeartHandshake,
  CheckCircle2,
  Phone,
} from "lucide-react";
import { SERVICES, SITE } from "@/lib/constants";
import { ScrollReveal, ScrollRevealGroup, ScrollRevealItem } from "@/components/ui/ScrollReveal";
import { InfiniteMovingCards } from "@/components/ui/InfiniteMovingCards";
import { cn } from "@/lib/utils";
import { LiquidGlassCard, LiquidGlassPill, LiquidGlassButton } from "@/components/ui/LiquidGlass";

const TRUST_BADGES = [
  { label: "Free Assessment", desc: "No-obligation care assessment" },
  { label: "Person-Centred", desc: "Care shaped around you" },
  { label: "Care Inspectorate Registered", desc: "Registration CS2025000100" },
  { label: "Staff Teams", desc: "Renfrewshire & North Ayrshire" },
];

const SERVICE_ICONS: Record<string, React.ElementType> = {
  Home: Heart,
  Clock: Clock,
  Brain: Shield,
  Stethoscope: Award,
  Heart: Heart,
  Users: Users,
};

const SERVICE_PILLARS_META: Record<string, {
  color: "blue" | "red" | "yellow";
  lipGradient: string;
  podBg: string;
  titleColor: string;
  badgeText: string;
  badgeBg: string;
  badgeColor: string;
  btnBorder: string;
  btnBg: string;
  btnText: string;
  hoverBorder: string;
  hoverShadow: string;
}> = {
  "domiciliary-care": {
    color: "blue",
    lipGradient: "from-[#004aad] to-[#2563eb]",
    podBg: "bg-gradient-to-br from-[#0056cc] to-[#004aad] shadow-[inset_2px_2px_4px_rgba(255,255,255,0.5),0_10px_22px_rgba(0,74,173,0.35)]",
    titleColor: "text-[#004aad]",
    badgeText: "Crown Blue",
    badgeBg: "bg-blue-50 border-blue-200",
    badgeColor: "text-[#004aad]",
    btnBorder: "border-blue-200",
    btnBg: "bg-blue-50/90 group-hover:bg-[#004aad]",
    btnText: "text-[#004aad] group-hover:text-white",
    hoverBorder: "hover:border-blue-400",
    hoverShadow: "hover:shadow-[0_20px_45px_-10px_rgba(0,74,173,0.22)]",
  },
  "live-in-care": {
    color: "red",
    lipGradient: "from-[#e61937] to-[#ff3355]",
    podBg: "bg-gradient-to-br from-[#ff2a4a] to-[#e61937] shadow-[inset_2px_2px_4px_rgba(255,255,255,0.5),0_10px_22px_rgba(230,25,55,0.35)]",
    titleColor: "text-[#be123c]",
    badgeText: "Royal Red",
    badgeBg: "bg-red-50 border-red-200",
    badgeColor: "text-[#be123c]",
    btnBorder: "border-red-200",
    btnBg: "bg-red-50/90 group-hover:bg-[#e61937]",
    btnText: "text-[#be123c] group-hover:text-white",
    hoverBorder: "hover:border-red-400",
    hoverShadow: "hover:shadow-[0_20px_45px_-10px_rgba(230,25,55,0.22)]",
  },
  "supported-living": {
    color: "yellow",
    lipGradient: "from-[#d97706] to-[#fbbf24]",
    podBg: "bg-gradient-to-br from-[#f59e0b] to-[#d97706] shadow-[inset_2px_2px_4px_rgba(255,255,255,0.6),0_10px_22px_rgba(245,158,11,0.4)]",
    titleColor: "text-[#b45309]",
    badgeText: "Crown Gold",
    badgeBg: "bg-amber-50 border-amber-200",
    badgeColor: "text-[#b45309]",
    btnBorder: "border-amber-200",
    btnBg: "bg-amber-50/90 group-hover:bg-[#d97706]",
    btnText: "text-[#b45309] group-hover:text-white",
    hoverBorder: "hover:border-amber-400",
    hoverShadow: "hover:shadow-[0_20px_45px_-10px_rgba(245,158,11,0.25)]",
  },
};

interface Testimonial {
  quote: string;
  name: string;
  relation: string;
  rating: number;
}

export function HomePageClient({ testimonials }: { testimonials: Testimonial[] }) {
  const [activePillar, setActivePillar] = useState<"all" | "domiciliary-care" | "live-in-care" | "supported-living">("all");
  const reduceMotion = useReducedMotion();
  const entrance = {
    duration: reduceMotion ? 0 : 0.45,
    ease: [0.16, 1, 0.3, 1],
  } as const;
  const entranceDelay = (delay: number) => (reduceMotion ? 0 : delay);

  return (
    <>
      {/* ══════════ HERO SECTION (FULL-WIDTH SPLIT BENTO SHOWCASE) ══════════ */}
      <section className="relative bg-[#f8fafc] text-slate-900 overflow-hidden py-12 sm:py-16 lg:py-20 border-b border-slate-200/60">
        {/* Subtle Apple-style multi-color radial ambient glows */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -right-32 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.02] dot-grid dot-grid-lg" aria-hidden="true" />

        <div className="relative mx-auto max-w-site px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Headline, Description & Actions */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div>
                {/* Apple Liquid Glass Badges Row */}
                <div className="flex flex-wrap items-center gap-2.5 mb-6">
                  <LiquidGlassPill dotColor="bg-[#004aad]" glow>
                    Registration CS2025000100
                  </LiquidGlassPill>
                  <LiquidGlassPill dotColor="bg-[#e61937]">
                    24/7 Rapid Response
                  </LiquidGlassPill>
                  <LiquidGlassPill dotColor="bg-[#f59e0b]">
                    Care Inspectorate Rated
                  </LiquidGlassPill>
                </div>

                {/* Heading with Vivid Spectrum Accent Text */}
                <h1 className="font-display text-[2.4rem] sm:text-5xl lg:text-[3.4rem] xl:text-[3.9rem] font-bold leading-[1.1] mb-6 text-slate-900">
                  Compassionate Care, <br className="hidden sm:inline" />
                  <span className="text-[#004aad]">Empowered</span>{" "}
                  <span className="text-[#e61937]">Safety</span> &amp;{" "}
                  <span className="text-[#b45309] italic">Independence.</span>
                </h1>

                {/* Description */}
                <p className="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed max-w-3xl mb-8 font-medium">
                  At Double Crown Healthcare, we provide person-centred care and housing support tailored around your unique life. Delivering skilled, compassionate care across Beith, Renfrewshire, North Ayrshire, and Greater Glasgow.
                </p>

                {/* Apple Liquid Glass Button System */}
                <div className="flex flex-wrap items-center gap-3.5">
                  <Link href="/free-assessment">
                    <LiquidGlassButton size="lg" variant="primary">
                      Free Care Assessment
                      <ArrowRight className="h-5 w-5" />
                    </LiquidGlassButton>
                  </Link>
                  <Link href="/contact">
                    <LiquidGlassButton size="lg" variant="secondary" className="text-[#e61937] border-rose-100">
                      <span>⚡</span> Rapid Care Cover
                    </LiquidGlassButton>
                  </Link>
                  <Link href="/careers">
                    <LiquidGlassButton size="lg" variant="secondary" className="text-[#b45309] border-amber-100">
                      <span>👑</span> Join Our Team
                    </LiquidGlassButton>
                  </Link>
                  <Link href="/services">
                    <LiquidGlassButton size="lg" variant="subtle">
                      Explore Services
                    </LiquidGlassButton>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Column: Scottish Care Excellence Photo & Quick-Connect Card */}
            <div className="lg:col-span-5">
              <LiquidGlassCard
                tint="blue"
                interactive={true}
                className="p-4 sm:p-5 rounded-3xl border border-white/90 shadow-[0_24px_60px_-15px_rgba(0,74,173,0.18)]"
              >
                <div className="relative h-[260px] sm:h-[310px] w-full rounded-2xl overflow-hidden border border-white/80 shadow-md">
                  <Image
                    src="/images/home-hero.jpg"
                    alt="Double Crown Healthcare Scottish Caregiver with Client"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                    priority
                    fetchPriority="high"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-white">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 px-3 py-1 text-xs font-bold text-white mb-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />
                        SSSC &amp; PVG Vetted Carers
                      </span>
                      <p className="font-display text-lg sm:text-xl font-bold leading-snug">
                        Trusted Home Support Across Scotland
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom Quick-Action & Regulatory Bar */}
                <div className="mt-4 grid sm:grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-white/85 border border-slate-200/70 p-3.5 flex items-center gap-3 shadow-xs">
                    <div className="h-10 w-10 rounded-xl bg-blue-50 text-[#004aad] flex items-center justify-center shrink-0">
                      <Award className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">Care Inspectorate</p>
                      <p className="text-[11px] font-semibold text-slate-500 truncate">Grade 4 &ldquo;Good&rdquo; Standard</p>
                    </div>
                  </div>

                  <a
                    href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                    className="rounded-2xl bg-gradient-to-r from-[#004aad] to-blue-600 text-white p-3.5 flex items-center justify-between gap-3 shadow-md hover:shadow-lg transition-all"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Phone className="h-4 w-4 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-blue-100">Direct Care Line</p>
                        <p className="text-xs sm:text-sm font-bold truncate">{SITE.phone}</p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </a>
                </div>
              </LiquidGlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ 3D LIQUID GLASS STAT STRIP ══════════ */}
      <section className="bg-gradient-to-b from-slate-50/70 to-white/90 border-b border-slate-200/60 py-8 relative">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <LiquidGlassCard tint="blue" className="p-6 text-center">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#004aad] tracking-tight">99.4%</div>
              <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-600 mt-2">Client &amp; Family Satisfaction</div>
            </LiquidGlassCard>
            <LiquidGlassCard tint="pearl" className="p-6 text-center">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#e61937] tracking-tight">24 / 7</div>
              <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-600 mt-2">On-Call Rapid Response Support</div>
            </LiquidGlassCard>
            <LiquidGlassCard tint="gold" className="p-6 text-center">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#b45309] tracking-tight">Grade 4</div>
              <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-600 mt-2">Care Inspectorate &quot;Good&quot; Rating</div>
            </LiquidGlassCard>
          </div>
        </div>
      </section>

      {/* ══════════ TRUST BADGES (3D CERAMIC TILES) ══════════ */}
      <section className="bg-white relative">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8 py-14">
          <ScrollRevealGroup className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8" staggerDelay={0.12}>
            {TRUST_BADGES.map((badge, idx) => {
              const accentColor = idx === 0 ? "text-[#004aad]" : idx === 1 ? "text-[#e61937]" : idx === 2 ? "text-[#b45309]" : "text-[#004aad]";
              return (
                <ScrollRevealItem key={badge.label}>
                  <div className="pressable-lift text-center p-6 clay-card bg-white border border-slate-100 hover:shadow-lg">
                    <p className={`font-display text-base sm:text-lg font-bold leading-snug ${accentColor}`}>{badge.label}</p>
                    <p className="mt-2 text-xs sm:text-sm font-medium text-slate-500">{badge.desc}</p>
                  </div>
                </ScrollRevealItem>
              );
            })}
          </ScrollRevealGroup>
        </div>
      </section>

      {/* ══════════ CALL ACTION BANNER (LIQUID GLASS ELEVATED SLAB) ══════════ */}
      <section className="bg-white py-6 relative">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <LiquidGlassCard tint="blue" className="p-8 sm:p-10 border border-white/80">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4 text-left">
                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-[#0056cc] to-[#004aad] text-white shadow-[0_8px_20px_rgba(0,74,173,0.35)] flex items-center justify-center shrink-0">
                  <HeartHandshake className="h-7 w-7" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="h-2 w-2 rounded-full bg-[#004aad]" />
                    <span className="h-2 w-2 rounded-full bg-[#e61937]" />
                    <span className="h-2 w-2 rounded-full bg-[#f59e0b]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#004aad]">Direct Coordinator Access</span>
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                    Arrange Reliable Care for Your Family Today
                  </h2>
                  <p className="text-sm font-medium text-slate-600 mt-1">
                    Get in touch with our named care coordinators for a flexible, custom-tailored package across Ayrshire &amp; Renfrewshire.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 w-full md:w-auto justify-start md:justify-end flex-wrap">
                <Link href="/free-assessment">
                  <LiquidGlassButton size="lg" variant="primary">
                    Free Care Assessment
                    <ArrowRight className="h-5 w-5" />
                  </LiquidGlassButton>
                </Link>
                <a href="tel:01413789667">
                  <LiquidGlassButton size="lg" variant="secondary">
                    📞 0141 378 9667
                  </LiquidGlassButton>
                </a>
              </div>
            </div>
          </LiquidGlassCard>
        </div>
      </section>

      {/* ══════════ OUR CARE SERVICES (3D CLAY TILES + 3D TABS) ══════════ */}
      <section className="bg-gradient-to-b from-white via-slate-50/70 to-white py-20 sm:py-24">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-4 py-1.5 text-sm font-bold text-[#004aad] mb-4 shadow-sm">
              <Sparkles className="h-4 w-4 text-[#f59e0b]" />
              Core Pillars of Care
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
              Our <span className="text-[#004aad]">Care</span> <span className="text-[#e61937]">Services</span> with <span className="text-[#b45309] italic">Dignity</span>
            </h2>
            <p className="mt-4 text-slate-600 text-lg leading-relaxed">
              Three core programs sculpted in Cupertino Ceramic White with authentic 3D clay physical depth and the official Double Crown vivid spectrum.
            </p>
          </ScrollReveal>

          {/* 3D Segmented Filter Pill Tabs */}
          <div className="flex justify-center mb-10">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-slate-100/90 p-1.5 sm:p-2 rounded-full border border-black/5 shadow-[inset_2px_2px_5px_rgba(0,0,0,0.1),inset_-2px_-2px_5px_rgba(255,255,255,0.95)]">
              <button
                type="button"
                onClick={() => setActivePillar("all")}
                className={cn(
                  "px-3.5 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer",
                  activePillar === "all"
                    ? "bg-slate-900 text-white shadow-[inset_1.5px_1.5px_3px_rgba(255,255,255,0.3),0_6px_18px_rgba(15,23,42,0.3)] -translate-y-[2px]"
                    : "text-slate-700 hover:text-slate-900"
                )}
              >
                All 3 Core Pillars
              </button>
              <button
                type="button"
                onClick={() => setActivePillar("domiciliary-care")}
                className={cn(
                  "px-3.5 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 flex items-center gap-1.5 cursor-pointer",
                  activePillar === "domiciliary-care"
                    ? "bg-[#004aad] text-white shadow-[inset_2px_2px_4px_rgba(255,255,255,0.4),0_8px_20px_-3px_rgba(0,74,173,0.38)] -translate-y-[2px]"
                    : "text-[#004aad] hover:bg-white/60"
                )}
              >
                <span className="h-2 w-2 rounded-full bg-[#004aad] shadow-[0_0_6px_#004aad]" />
                Domiciliary (Blue)
              </button>
              <button
                type="button"
                onClick={() => setActivePillar("live-in-care")}
                className={cn(
                  "px-3.5 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 flex items-center gap-1.5 cursor-pointer",
                  activePillar === "live-in-care"
                    ? "bg-[#e61937] text-white shadow-[inset_2px_2px_4px_rgba(255,255,255,0.4),0_8px_20px_-3px_rgba(230,25,55,0.38)] -translate-y-[2px]"
                    : "text-[#e61937] hover:bg-white/60"
                )}
              >
                <span className="h-2 w-2 rounded-full bg-[#e61937] shadow-[0_0_6px_#e61937]" />
                Live-In (Red)
              </button>
              <button
                type="button"
                onClick={() => setActivePillar("supported-living")}
                className={cn(
                  "px-3.5 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 flex items-center gap-1.5 cursor-pointer",
                  activePillar === "supported-living"
                    ? "bg-[#d97706] text-white shadow-[inset_2px_2px_4px_rgba(255,255,255,0.5),0_8px_20px_-3px_rgba(245,158,11,0.4)] -translate-y-[2px]"
                    : "text-[#b45309] hover:bg-white/60"
                )}
              >
                <span className="h-2 w-2 rounded-full bg-[#f59e0b] shadow-[0_0_6px_#f59e0b]" />
                Supported Living (Gold)
              </button>
            </div>
          </div>

          <ScrollRevealGroup className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8" staggerDelay={0.08} threshold={0}>
            {SERVICES.filter((service) =>
              ["domiciliary-care", "live-in-care", "supported-living"].includes(service.slug)
            ).map((service) => {
              const Icon = SERVICE_ICONS[service.icon] || Heart;
              const meta = SERVICE_PILLARS_META[service.slug] || SERVICE_PILLARS_META["domiciliary-care"];
              const isDimmed = activePillar !== "all" && activePillar !== service.slug;
              const isSelected = activePillar === service.slug;

              return (
                <ScrollRevealItem key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className={cn(
                      "group pressable-lift flex h-full flex-col p-8 sm:p-9 bg-white rounded-3xl relative overflow-hidden border border-slate-100 transition-all duration-300",
                      "shadow-[inset_3.5px_3.5px_7px_rgba(255,255,255,1),0_16px_36px_-10px_rgba(0,0,0,0.06),0_2px_8px_rgba(0,0,0,0.02)]",
                      meta.hoverShadow,
                      meta.hoverBorder,
                      isDimmed && "opacity-40 scale-[0.98]",
                      isSelected && "ring-2 ring-offset-2 ring-slate-900 shadow-2xl -translate-y-2 scale-[1.02]"
                    )}
                  >
                    {/* 3D Top Accent Lip */}
                    <div className={cn("absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r", meta.lipGradient)} />

                    {/* 3D Clay Icon Pod */}
                    <div className={cn("h-14 w-14 rounded-2xl flex items-center justify-center text-white border border-white/50 mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-1", meta.podBg)}>
                      <Icon className="h-7 w-7" />
                    </div>

                    <div className="flex items-center gap-2 mb-2">
                      <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border", meta.badgeBg, meta.badgeColor)}>
                        {meta.badgeText}
                      </span>
                    </div>

                    <h3 className={cn("font-display text-2xl font-bold transition-colors", meta.titleColor)}>
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed flex-grow">
                      {service.shortDesc}
                    </p>

                    <div className="mt-7 pt-4 border-t border-slate-100/80">
                      <span className={cn(
                        "inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition-all duration-200",
                        meta.btnBorder,
                        meta.btnBg,
                        meta.btnText
                      )}>
                        Explore Service <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </ScrollRevealItem>
              );
            })}
          </ScrollRevealGroup>

          <ScrollReveal delay={0.3} className="text-center mt-12">
            <Link
              href="/services"
              className="pressable-lift clay-btn inline-flex items-center gap-2 px-8 py-4 font-bold text-slate-800 hover:text-[#004aad] border border-slate-200 shadow-sm"
            >
              View All Services <ArrowRight className="h-5 w-5" />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ══════════ PHILOSOPHY / RESPECT SECTION ══════════ */}
      <section className="bg-gradient-to-b from-white to-amber-50/20 py-20 sm:py-24">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-4 py-1.5 text-sm font-bold text-[#004aad] mb-4 shadow-sm">
                <Award className="h-4 w-4 text-[#f59e0b]" />
                Our Philosophy
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
                A Philosophy Built on{" "}
                <span className="bg-gradient-to-r from-[#004aad] via-[#e61937] to-[#d97706] bg-clip-text text-transparent">Respect &amp; Standards</span>
              </h2>
              <LiquidGlassCard tint="pearl" className="p-8 border border-white/80 shadow-lg mt-6">
                <p className="text-slate-700 text-lg leading-relaxed">
                  We believe that home care should be defined by high standards, reliable coordinators, and a genuine commitment to quality. Our services are tailored to align with Care Inspectorate Scotland regulations and SSSC codes of practice, ensuring your family receives safe, compassionate care.
                </p>
              </LiquidGlassCard>
            </ScrollReveal>
            
            <ScrollRevealGroup className="flex flex-col gap-6" staggerDelay={0.1}>
              <ScrollRevealItem>
                <LiquidGlassCard tint="blue" className="p-6 sm:p-8 border border-white/80 shadow-md">
                  <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-[#0056cc] to-[#004aad] flex items-center justify-center text-white shadow-[0_8px_18px_rgba(0,74,173,0.3)] mb-4">
                    <Heart className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    Tailored Home Care
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    Daily personal care, grooming assistance, and meal preparation structured around your schedule. We build a personalized care routine that supports choice and independence.
                  </p>
                </LiquidGlassCard>
              </ScrollRevealItem>

              <ScrollRevealItem>
                <LiquidGlassCard tint="gold" className="p-6 sm:p-8 border border-white/80 shadow-md">
                  <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-[#f59e0b] to-[#d97706] flex items-center justify-center text-white shadow-[0_8px_18px_rgba(245,158,11,0.35)] mb-4">
                    <Shield className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    SSSC Regulated Staff
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    Carers are matched for personality, fully PVG-checked, and committed to protecting client dignity. We invest in ongoing training to ensure safety and clinical peace of mind.
                  </p>
                </LiquidGlassCard>
              </ScrollRevealItem>
            </ScrollRevealGroup>
          </div>
        </div>
      </section>

      {/* ══════════ TESTIMONIALS (CUPERTINO CERAMIC + 3D CLAY VIVID SPECTRUM) ══════════ */}
      <section className="relative bg-gradient-to-b from-slate-50/50 via-white to-slate-50/70 text-slate-900 py-20 sm:py-24 overflow-hidden border-y border-slate-200/60">
        <div className="absolute inset-0 opacity-[0.02] dot-grid dot-grid-lg" aria-hidden="true" />
        {/* Subtle Apple-style multi-color radial ambient glows */}
        <div className="absolute -top-16 left-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 left-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-14 max-w-3xl mx-auto">
            {/* 3D Pill Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-4 py-1.5 text-sm font-bold text-[#004aad] mb-4 shadow-sm">
              <Sparkles className="h-4 w-4 text-[#f59e0b]" />
              Verified Family Experiences
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
              What you can expect <span className="text-[#004aad]">from</span> <span className="text-[#e61937]">our</span> <span className="text-[#b45309] italic">care</span>
            </h2>
            <p className="mt-4 text-slate-600 text-lg leading-relaxed">
              We know that inviting a care provider into your home requires trust. Here is how our person-centred care brings real peace of mind to Scottish families.
            </p>
          </ScrollReveal>

          {testimonials.length > 0 ? (
            <InfiniteMovingCards items={testimonials} direction="left" speed="normal" />
          ) : (
            <ScrollReveal>
              <div className="relative rounded-3xl border border-slate-100 bg-slate-50/50 py-16 px-8 text-center shadow-inner">
                {/* Animated gradient ring */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#004aad]/5 via-[#f59e0b]/5 to-[#e61937]/5 motion-safe:animate-pulse-soft" />
                <div className="relative">
                  {/* Stars decoration */}
                  <div className="flex justify-center gap-2 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.92, rotate: reduceMotion ? 0 : -8 }}
                        animate={{ opacity: reduceMotion ? 1 : [0.55, 1, 0.55], scale: 1, rotate: 0 }}
                        transition={{
                          delay: entranceDelay(i * 0.08),
                          duration: reduceMotion ? 0 : 1.8,
                          repeat: reduceMotion ? 0 : Infinity,
                          repeatType: "reverse",
                          ease: "easeInOut",
                        }}
                      >
                        <Sparkles className="h-7 w-7 text-[#f59e0b]" />
                      </motion.div>
                    ))}
                  </div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={entrance}
                  >
                    <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 border border-amber-200 px-5 py-2 text-sm font-bold text-[#b45309] mb-5 tracking-widest uppercase shadow-sm">
                      <Sparkles className="h-4 w-4 text-[#f59e0b]" /> Coming Soon
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
                      Family Reviews On Their Way
                    </h3>
                    <p className="mt-4 text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed">
                      We&apos;re just getting started. As our families share their experiences, their
                      reviews will appear right here. Be the first to leave yours!
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                      <Link
                        href="/reviews"
                        className="clay-btn-yellow pressable-lift inline-flex items-center justify-center gap-2 px-8 py-3.5 font-bold text-white shadow-lg"
                      >
                        <Sparkles className="h-5 w-5" />
                        Leave a Review
                      </Link>
                    </div>
                  </motion.div>
                </div>
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* ══════════ PROSPECTIVE CANDIDATES CTA ══════════ */}
      <section className="relative bg-gradient-to-b from-white via-slate-50/70 to-slate-50 text-slate-900 py-20 sm:py-24 overflow-hidden border-t border-slate-200/60">
        <div className="absolute inset-0 opacity-[0.02] dot-grid dot-grid-lg" aria-hidden="true" />
        {/* Apple-style ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-gradient-to-r from-blue-500/10 via-rose-500/8 to-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative mx-auto max-w-site px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2.5 rounded-full bg-blue-50 border border-blue-200 px-4 py-1.5 text-sm font-bold text-[#004aad] mb-6 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#004aad]" />
              <span className="h-2 w-2 rounded-full bg-[#e61937]" />
              <span className="h-2 w-2 rounded-full bg-[#f59e0b]" />
              <span>Prospective Candidates</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 max-w-3xl mx-auto leading-tight">
              Explore a <span className="text-[#004aad]">Rewarding</span> <span className="text-[#e61937]">Career</span> in <span className="text-[#b45309] italic">Healthcare</span>
            </h2>
            <p className="mt-6 text-slate-600 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed">
              Join our dedicated care support teams and make a real difference in your local community. We offer comprehensive training and supportive career growth.
            </p>
            <div className="mt-10 flex items-center justify-center gap-4 flex-wrap">
              <Link
                href="/careers"
                className="clay-btn-blue pressable-lift inline-flex items-center justify-center gap-2 px-8 py-4 font-bold text-white shadow-xl hover:shadow-2xl"
              >
                Join Our Team
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/careers"
                className="clay-btn pressable-lift inline-flex items-center justify-center gap-2 px-7 py-4 font-bold text-slate-800 border border-slate-200 shadow-sm"
              >
                Browse Open Roles
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
