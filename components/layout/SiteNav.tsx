"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Menu,
  X,
  ChevronRight,
  ChevronDown,
  Sun,
  Moon,
  Phone,
  ShieldCheck,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { NAV_LINKS, SERVICES, SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [servicesCurtainOpen, setServicesCurtainOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => {
      setIsDark(root.classList.contains("dark"));
    };

    try {
      const saved = localStorage.getItem("dc-theme");
      if (saved === "dark" && !root.classList.contains("dark")) {
        root.classList.add("dark");
      } else if (saved === "light" && root.classList.contains("dark")) {
        root.classList.remove("dark");
      }
    } catch {}

    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const nextDark = !root.classList.contains("dark");
    if (nextDark) {
      root.classList.add("dark");
      try {
        localStorage.setItem("dc-theme", "dark");
      } catch {}
    } else {
      root.classList.remove("dark");
      try {
        localStorage.setItem("dc-theme", "light");
      } catch {}
    }
    setIsDark(nextDark);
  };

  useEffect(() => {
    setOpen(false);
    setServicesCurtainOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1360) setOpen(false);
      if (window.innerWidth < 1360) setServicesCurtainOpen(false);
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const logoSizeClass = cn(
    "w-auto transition-[height,transform] duration-300 ease-out motion-safe:group-hover:scale-[1.03]",
    scrolled
      ? "h-9 sm:h-10 lg:h-11 xl:h-12"
      : "h-10 sm:h-11 lg:h-12 xl:h-14"
  );

  return (
    <>
      <ScrollProgress />

      {/* 2px Specular Brand Hairline */}
      <div className="rainbow-bar h-[2px]" />

      {/* Main Tesla / Apple Spatial Glass Command Header */}
      <header
        onMouseLeave={() => {
          setHoveredLink(null);
          setServicesCurtainOpen(false);
        }}
        className={cn(
          "site-header-bar sticky top-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-white/88 backdrop-blur-2xl shadow-[0_20px_50px_-20px_rgba(15,23,42,0.12)] border-b border-slate-200/80"
            : "bg-white/80 backdrop-blur-xl border-b border-slate-200/60"
        )}
      >
        <div className="mx-auto max-w-site px-3 sm:px-6 lg:px-8">
          <div
            className={cn(
              "flex items-center justify-between gap-3 xl:gap-6 transition-[height] duration-300 ease-out",
              scrolled ? "h-16 lg:h-[4.25rem]" : "h-[4.25rem] sm:h-20"
            )}
          >
            {/* Left: Transparent Brand Emblem (Light Mode & Dark Mode) */}
            <Link
              href="/"
              className="site-logo-badge flex items-center group shrink-0 bg-transparent transition-all"
            >
              <span className="theme-show-when-light items-center">
                <Image
                  src="/care_logo.png"
                  alt="Double Crown Healthcare"
                  width={250}
                  height={108}
                  sizes="(max-width: 640px) 110px, (max-width: 1280px) 135px, 180px"
                  className={logoSizeClass}
                  priority
                />
              </span>
              <span className="theme-show-when-dark items-center">
                <Image
                  src="/care_logo_dark.png"
                  alt="Double Crown Healthcare"
                  width={250}
                  height={108}
                  sizes="(max-width: 640px) 110px, (max-width: 1280px) 135px, 180px"
                  className={logoSizeClass}
                />
              </span>
            </Link>

            {/* ==============================================================
                LARGE SCREEN (>= 1360px): FULL-SPAN TESLA TRACK + MAGNETIC PILL
               ============================================================== */}
            <nav
              aria-label="Primary Navigation"
              className="hidden min-[1360px]:flex flex-1 items-center justify-between px-4 xl:px-8 2xl:px-12"
            >
              {NAV_LINKS.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(link.href));
                const isHovered = hoveredLink === link.href;
                const isServices = link.href === "/services";

                return (
                  <div
                    key={link.href}
                    onMouseEnter={() => {
                      setHoveredLink(link.href);
                      if (isServices) {
                        setServicesCurtainOpen(true);
                      } else {
                        setServicesCurtainOpen(false);
                      }
                    }}
                    className="relative flex-1 flex justify-center"
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        "relative z-10 w-full inline-flex items-center justify-center gap-1.5 px-3 2xl:px-5 py-2.5 rounded-xl text-[13.5px] 2xl:text-[15px] font-bold tracking-wide transition-colors duration-200 whitespace-nowrap",
                        isActive
                          ? isDark
                            ? "text-white"
                            : "text-[#004aad]"
                          : isDark
                            ? "text-slate-300 hover:text-white"
                            : "text-slate-700 hover:text-slate-950"
                      )}
                    >
                      {/* Gliding Magnetic Hover / Active Pill (Tesla Style) */}
                      {(isHovered || (isActive && !hoveredLink)) && (
                        <motion.span
                          layoutId="tesla-nav-pill"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                          }}
                          className={cn(
                            "absolute inset-0 -z-10 rounded-xl",
                            isActive
                              ? isDark
                                ? "bg-sky-500/18 border border-sky-400/35 shadow-[0_0_20px_rgba(56,189,248,0.15)]"
                                : "bg-blue-50/95 border border-blue-200/90 shadow-2xs"
                              : isDark
                                ? "bg-white/[0.08] border border-white/10"
                                : "bg-slate-900/[0.05] border border-slate-900/[0.06]"
                          )}
                        />
                      )}

                      {/* Active Route Luminous Dot */}
                      {isActive && (
                        <span
                          className={cn(
                            "h-1.5 w-1.5 rounded-full shrink-0",
                            isDark
                              ? "bg-sky-400 shadow-[0_0_8px_#38bdf8]"
                              : "bg-[#004aad]"
                          )}
                        />
                      )}

                      <span>{link.label}</span>

                      {isServices && (
                        <ChevronDown
                          className={cn(
                            "h-3.5 w-3.5 transition-transform duration-200 opacity-75",
                            servicesCurtainOpen && "rotate-180 text-sky-400 opacity-100"
                          )}
                        />
                      )}
                    </Link>
                  </div>
                );
              })}
            </nav>

            {/* ==============================================================
                LARGE SCREEN (>= 1360px): UNIFIED APPLE/TESLA UTILITY POD + CTA
               ============================================================== */}
            <div className="hidden min-[1360px]:flex items-center gap-3 shrink-0">
              {/* Unified Segmented Glass Utility Pod: Staff Portal + Theme Orb */}
              <div
                className={cn(
                  "inline-flex items-center rounded-2xl p-1 border transition-all",
                  isDark
                    ? "bg-slate-900/80 border-slate-700/80 shadow-inner"
                    : "bg-slate-100/90 border-slate-200/90 shadow-2xs"
                )}
              >
                <Link
                  href="/admin"
                  title="Admin Dashboard & Staff Portal"
                  className={cn(
                    "inline-flex items-center gap-2 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all whitespace-nowrap",
                    pathname.startsWith("/admin")
                      ? "bg-[#004aad] text-white shadow-xs"
                      : isDark
                        ? "text-slate-200 hover:bg-slate-800 hover:text-white"
                        : "text-slate-800 hover:bg-white hover:text-[#004aad]"
                  )}
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                  <span>Staff Portal</span>
                </Link>

                <div
                  className={cn(
                    "h-4 w-[1px] mx-1",
                    isDark ? "bg-slate-700" : "bg-slate-300/80"
                  )}
                />

                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                  title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-all cursor-pointer whitespace-nowrap",
                    isDark
                      ? "bg-amber-400/15 text-amber-300 hover:bg-amber-400/25 border border-amber-400/30"
                      : "bg-slate-900 text-white hover:bg-slate-800"
                  )}
                >
                  <span className="theme-show-when-light inline-flex items-center gap-1.5">
                    <Moon className="h-3.5 w-3.5 text-amber-300 fill-amber-300" />
                    <span>Dark</span>
                  </span>
                  <span className="theme-show-when-dark inline-flex items-center gap-1.5">
                    <Sun className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                    <span>Light</span>
                  </span>
                </button>
              </div>

              {/* Anodized Sapphire Primary CTA */}
              <Link
                href="/free-assessment"
                className="group relative inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#004aad] via-blue-600 to-blue-500 px-5 py-2.5 text-xs 2xl:text-[13px] font-extrabold tracking-wide text-white shadow-[0_10px_25px_-6px_rgba(0,74,173,0.55),inset_0_1px_0_0_rgba(255,255,255,0.35)] hover:shadow-[0_14px_30px_-6px_rgba(37,99,235,0.7)] hover:-translate-y-0.5 active:translate-y-0 transition-all whitespace-nowrap"
              >
                <span>Free Assessment</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>

            {/* ==============================================================
                MEDIUM & SMALL SCREENS (< 1360px): FOLDED APPLE/TESLA POD BAR
               ============================================================== */}
            <div className="flex min-[1360px]:hidden items-center gap-2 sm:gap-2.5 shrink-0">
              {/* Compact Segmented Glass Pod: Staff Portal + Theme */}
              <div
                className={cn(
                  "inline-flex items-center rounded-2xl p-1 border",
                  isDark
                    ? "bg-slate-900/85 border-slate-700/80"
                    : "bg-slate-100/95 border-slate-200/90"
                )}
              >
                <Link
                  href="/admin"
                  title="Staff & Admin Portal"
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-xl px-2.5 sm:px-3 py-1.5 text-xs font-bold whitespace-nowrap",
                    isDark ? "text-slate-200" : "text-slate-800"
                  )}
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="hidden sm:inline">Staff Portal</span>
                  <span className="sm:hidden">Admin</span>
                </Link>

                <div
                  className={cn(
                    "h-4 w-[1px] mx-0.5",
                    isDark ? "bg-slate-700" : "bg-slate-300"
                  )}
                />

                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-bold cursor-pointer whitespace-nowrap",
                    isDark
                      ? "bg-amber-400/15 text-amber-300 border border-amber-400/30"
                      : "bg-slate-900 text-white"
                  )}
                >
                  <span className="theme-show-when-light inline-flex items-center gap-1">
                    <Moon className="h-3.5 w-3.5 text-amber-300 fill-amber-300" />
                    <span className="hidden md:inline">Dark</span>
                  </span>
                  <span className="theme-show-when-dark inline-flex items-center gap-1">
                    <Sun className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                    <span className="hidden md:inline">Light</span>
                  </span>
                </button>
              </div>

              {/* Medium Screen CTA (Hidden on small phones so header never crowds) */}
              <Link
                href="/free-assessment"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-2xl bg-gradient-to-r from-[#004aad] to-blue-600 text-white px-4 py-2 text-xs font-extrabold shadow-[0_8px_20px_-6px_rgba(0,74,173,0.5),inset_0_1px_0_rgba(255,255,255,0.3)] whitespace-nowrap"
              >
                <span>Free Assessment</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              {/* Tesla-Style Frosted Menu Trigger */}
              <button
                type="button"
                onClick={() => setOpen(!open)}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl border font-extrabold text-xs transition-all cursor-pointer",
                  open
                    ? "bg-[#e61937] text-white border-[#e61937] shadow-md"
                    : isDark
                      ? "bg-slate-800/90 text-white border-slate-700 hover:bg-slate-700"
                      : "bg-white text-slate-900 border-slate-200/90 hover:bg-slate-100 shadow-2xs"
                )}
                aria-label="Toggle navigation menu"
                aria-expanded={open}
              >
                {open ? (
                  <>
                    <X className="h-4 w-4" />
                    <span>Close</span>
                  </>
                ) : (
                  <>
                    <Menu className="h-4 w-4 text-sky-500" />
                    <span>Menu</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* ================================================================
            DESKTOP TESLA-STYLE FULL-WIDTH SERVICES MEGA-CURTAIN (>= 1360px)
           ================================================================ */}
        <AnimatePresence>
          {servicesCurtainOpen && (
            <motion.div
              initial={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
              transition={{ duration: reduceMotion ? 0 : 0.18, ease: "easeOut" }}
              onMouseEnter={() => setServicesCurtainOpen(true)}
              onMouseLeave={() => setServicesCurtainOpen(false)}
              className={cn(
                "hidden min-[1360px]:block absolute left-0 right-0 top-full z-50 border-b backdrop-blur-2xl shadow-[0_30px_70px_-20px_rgba(0,0,0,0.45)]",
                isDark
                  ? "bg-slate-950/95 border-slate-800/90 text-white"
                  : "bg-white/95 border-slate-200/90 text-slate-900"
              )}
            >
              <div className="mx-auto max-w-site px-8 py-7">
                <div className="grid grid-cols-12 gap-8 items-stretch">
                  {/* Left Column: Regulated Care Suite Summary */}
                  <div
                    className={cn(
                      "col-span-3 pr-6 border-r flex flex-col justify-between",
                      isDark ? "border-slate-800" : "border-slate-200/80"
                    )}
                  >
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-sky-500">
                        <Sparkles className="h-3.5 w-3.5 text-[#f59e0b]" />
                        Regulated Care Suite
                      </div>
                      <h3 className="mt-2 font-display text-xl font-extrabold tracking-tight">
                        7 Specialist Home Care Services
                      </h3>
                      <p
                        className={cn(
                          "mt-2 text-xs leading-relaxed",
                          isDark ? "text-slate-400" : "text-slate-600"
                        )}
                      >
                        Person-centred care packages tailored around your family&apos;s schedule across Renfrewshire, North Ayrshire &amp; Greater Glasgow.
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-500/15 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-500">
                        <ShieldCheck className="h-4 w-4" />
                        Care Inspectorate Grade 4 &ldquo;Good&rdquo;
                      </span>
                      <Link
                        href="/services"
                        onClick={() => setServicesCurtainOpen(false)}
                        className="text-xs font-extrabold text-sky-500 hover:underline inline-flex items-center gap-1"
                      >
                        <span>View All</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Center 6 Columns: 7 Specialist Services Grid */}
                  <div className="col-span-6 grid grid-cols-3 gap-3">
                    {SERVICES.slice(0, 6).map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        onClick={() => setServicesCurtainOpen(false)}
                        className={cn(
                          "group rounded-2xl p-3.5 border transition-all flex flex-col justify-between",
                          isDark
                            ? "bg-slate-900/70 border-slate-800 hover:border-sky-500/40 hover:bg-slate-800/80"
                            : "bg-slate-50/80 border-slate-200/80 hover:border-blue-300 hover:bg-blue-50/40"
                        )}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-xs font-extrabold group-hover:text-sky-500 transition-colors">
                              {service.title}
                            </span>
                            <ChevronRight className="h-3.5 w-3.5 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                          </div>
                          <p
                            className={cn(
                              "mt-1 text-xs line-clamp-2 leading-snug",
                              isDark ? "text-slate-400" : "text-slate-600"
                            )}
                          >
                            {service.shortDesc}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>

                  {/* Right 3 Columns: Direct 24/7 Care Coordination Card */}
                  <div className="col-span-3 rounded-2xl p-5 bg-gradient-to-br from-[#004aad] via-blue-700 to-slate-900 text-white flex flex-col justify-between shadow-lg">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-0.5 text-xs font-bold text-sky-200">
                        24/7 Rapid Response
                      </span>
                      <div className="mt-3 font-display text-xl font-extrabold tracking-tight">
                        {SITE.phone}
                      </div>
                      <p className="mt-1.5 text-xs text-blue-100/90 leading-relaxed">
                        Immediate hospital discharge cover, respite support &amp; free home care assessments.
                      </p>
                    </div>
                    <div className="mt-4 flex items-center gap-2">
                      <Link
                        href="/free-assessment"
                        onClick={() => setServicesCurtainOpen(false)}
                        className="w-full text-center rounded-xl bg-white text-[#004aad] py-2 px-3 text-xs font-extrabold shadow hover:bg-blue-50 transition-colors"
                      >
                        Book Free Assessment &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ================================================================
            MEDIUM & SMALL SCREEN COMMAND CURTAIN (< 1360px: Laptop, Tablet, Mobile)
           ================================================================ */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: reduceMotion ? 0 : -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : -10 }}
              transition={{ duration: reduceMotion ? 0 : 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="min-[1360px]:hidden absolute left-0 right-0 top-full z-50 px-3 sm:px-6 pt-2 pb-5"
            >
              <nav
                aria-label="Mobile and Laptop Navigation Drawer"
                className={cn(
                  "mx-auto max-w-site rounded-3xl border p-4 sm:p-6 backdrop-blur-2xl shadow-[0_28px_70px_-15px_rgba(0,0,0,0.45)] max-h-[calc(100vh-5.5rem)] overflow-y-auto",
                  isDark
                    ? "bg-slate-950/95 border-slate-800 text-white"
                    : "bg-white/95 border-slate-200/90 text-slate-900"
                )}
              >
                {/* Top Header Strip Inside Curtain */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-500/15">
                  <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-sky-500">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Double Crown Navigation &middot; Reg. {SITE.registrationNumber}
                  </span>
                  <span className="text-xs font-bold text-amber-500">
                    Care Inspectorate Grade 4 &ldquo;Good&rdquo;
                  </span>
                </div>

                {/* Responsive Grid of 9 Navigation Links (1 col Mobile, 2 col Tablet, 3 col Laptop) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {NAV_LINKS.map((link) => {
                    const isActive =
                      pathname === link.href ||
                      (link.href !== "/" && pathname.startsWith(link.href));
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex items-center justify-between px-4 py-3.5 text-sm font-extrabold rounded-2xl border transition-all active:scale-[0.99]",
                          isActive
                            ? isDark
                              ? "bg-sky-500/20 text-sky-300 border-sky-400/40 shadow-xs"
                              : "bg-blue-50 text-[#004aad] border-blue-200 shadow-2xs"
                            : isDark
                              ? "bg-slate-900/80 text-slate-200 border-slate-800 hover:border-slate-700 hover:bg-slate-800"
                              : "bg-slate-50/80 text-slate-800 border-slate-200/70 hover:bg-blue-50/50 hover:text-[#004aad]"
                        )}
                      >
                        <span className="flex items-center gap-2.5">
                          {isActive && (
                            <span className="h-2 w-2 rounded-full bg-sky-400" />
                          )}
                          <span>{link.label}</span>
                        </span>
                        <ChevronRight className="h-4 w-4 opacity-50 shrink-0" />
                      </Link>
                    );
                  })}
                </div>

                {/* Bottom Executive Actions Bar */}
                <div className="mt-5 pt-4 border-t border-slate-500/15 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <Link
                    href="/free-assessment"
                    onClick={() => setOpen(false)}
                    className="sm:col-span-2 flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl text-sm font-extrabold text-white bg-gradient-to-r from-[#004aad] via-blue-600 to-blue-500 shadow-lg"
                  >
                    <span>Book a Free Care Assessment</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <a
                    href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                    className={cn(
                      "flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl text-sm font-extrabold border",
                      isDark
                        ? "bg-slate-900 border-slate-800 text-white"
                        : "bg-slate-100 border-slate-200 text-slate-900"
                    )}
                  >
                    <Phone className="h-4 w-4 text-[#e61937]" />
                    <span>{SITE.phone}</span>
                  </a>
                </div>

                {/* Subtle Builder Signature inside Drawer */}
                <div className="mt-4 pt-3 border-t border-slate-500/15 flex items-center justify-between text-[11px] text-slate-400">
                  <span>&copy; {new Date().getFullYear()} {SITE.shortName}</span>
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                    Built by <strong className={isDark ? "text-sky-300" : "text-[#004aad]"}>PrimeClovis Management Solutions &amp; Technologies</strong>
                  </span>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
