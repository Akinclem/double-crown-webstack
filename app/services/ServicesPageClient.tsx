"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Clock,
  Phone,
  HeartHandshake,
} from "lucide-react";
import { SERVICES, SITE } from "@/lib/constants";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function ServicesPageClient() {
  return (
    <>
      {/* Bespoke Full-Width Hero Section */}
      <section className="page-header">
        <div className="relative mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-[2rem] bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl border border-slate-200/90 dark:border-slate-700/80 p-6 sm:p-10 lg:p-12 xl:p-14 shadow-[0_24px_60px_-15px_rgba(0,74,173,0.1)] overflow-hidden">
            {/* Subtle Brand Spectrum Top Lip */}
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#004aad] via-[#e61937] to-[#f59e0b]" />

            {/* Top Row: Headline & Lead on Left + Bespoke Action Suite on Right */}
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 xl:col-span-8 text-left">
                <motion.h1
                  initial={false}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-extrabold text-slate-900 leading-[1.1] tracking-tight"
                >
                  Our <span className="text-[#004aad]">Care</span>{" "}
                  <span className="text-[#e61937]">Services</span>,{" "}
                  <span className="text-[#b45309] italic">Shaped Around You.</span>
                </motion.h1>

                <motion.p
                  initial={false}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className="mt-5 text-base sm:text-lg lg:text-xl text-slate-600 font-medium leading-relaxed"
                >
                  Every person&apos;s care needs are unique. We deliver flexible, person-centred home care and housing support across Renfrewshire, North Ayrshire, and Greater Glasgow — empowering you or your loved one to live safely and independently at every stage.
                </motion.p>
              </div>

              {/* Bespoke Action Suite */}
              <motion.div
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="lg:col-span-5 xl:col-span-4 flex flex-col gap-3.5 rounded-2xl bg-slate-50/90 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 p-5 sm:p-6 shadow-xs"
              >
                <Link
                  href="/free-assessment"
                  className="clay-btn-primary pressable-lift w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 font-bold text-white shadow-lg text-sm sm:text-base"
                >
                  Book Free Assessment
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <div className="grid sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
                  <a
                    href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                    className="clay-btn pressable-lift inline-flex items-center justify-center gap-2 px-5 py-3.5 font-bold text-slate-800 border border-slate-200 dark:border-slate-700 text-sm sm:text-base"
                  >
                    <Phone className="h-4 w-4 text-[#e61937] shrink-0" />
                    <span>{SITE.phone}</span>
                  </a>
                  <Link
                    href="/pricing"
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-3.5 rounded-xl bg-amber-50/95 dark:bg-amber-500/15 hover:bg-amber-100/90 border border-amber-200 dark:border-amber-500/35 text-[#b45309] font-bold text-sm sm:text-base transition-colors"
                  >
                    <span>View Transparent Pricing</span>
                    <span>&rarr;</span>
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* Bottom Row: Full-Width Bespoke 3-Column Service Assurance Cards */}
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="mt-9 pt-8 border-t border-slate-200/80 dark:border-slate-700/80 grid sm:grid-cols-3 gap-4 lg:gap-6"
            >
              <div className="relative rounded-2xl bg-slate-50/80 dark:bg-slate-800/75 border border-slate-200/80 dark:border-slate-700/70 p-5 flex items-center gap-4 overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1 bg-[#004aad]" />
                <div className="h-12 w-12 rounded-2xl bg-blue-50 dark:bg-blue-500/20 text-[#004aad] flex items-center justify-center shrink-0 shadow-2xs">
                  <HeartHandshake className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm sm:text-base font-bold text-slate-900">Bespoke Plans</p>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Co-designed with family</p>
                </div>
              </div>

              <div className="relative rounded-2xl bg-slate-50/80 dark:bg-slate-800/75 border border-slate-200/80 dark:border-slate-700/70 p-5 flex items-center gap-4 overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1 bg-[#e61937]" />
                <div className="h-12 w-12 rounded-2xl bg-rose-50 dark:bg-rose-500/20 text-[#e61937] flex items-center justify-center shrink-0 shadow-2xs">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm sm:text-base font-bold text-slate-900">24/7 Response</p>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Rapid cover &amp; on-call</p>
                </div>
              </div>

              <div className="relative rounded-2xl bg-slate-50/80 dark:bg-slate-800/75 border border-slate-200/80 dark:border-slate-700/70 p-5 flex items-center gap-4 overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1 bg-[#f59e0b]" />
                <div className="h-12 w-12 rounded-2xl bg-amber-50 dark:bg-amber-500/20 text-[#b45309] flex items-center justify-center shrink-0 shadow-2xs">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm sm:text-base font-bold text-slate-900">SSSC &amp; PVG</p>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Fully vetted Scottish staff</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
          {SERVICES.map((service, i) => {
            const isEven = i % 2 === 0;
            return (
              <ScrollReveal key={service.slug} direction={isEven ? "left" : "right"}>
                <div
                  id={service.slug}
                  className={`scroll-mt-28 flex flex-col lg:flex-row gap-8 lg:gap-14 items-center p-6 sm:p-8 lg:p-10 rounded-3xl border border-slate-200/70 bg-gradient-to-b from-white to-slate-50/40 shadow-[0_10px_35px_-15px_rgba(0,0,0,0.05)] ${
                    !isEven ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Image */}
                  <motion.div
                    whileHover={{ scale: 1.015 }}
                    transition={{ duration: 0.3 }}
                    className="w-full lg:w-5/12 aspect-[4/3] rounded-2xl overflow-hidden shadow-lg relative group shrink-0"
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 42vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </motion.div>

                  {/* Content */}
                  <div className="w-full lg:w-7/12">
                    <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-3.5 py-1 text-xs font-bold text-[#004aad] mb-3">
                      Specialist Care Program 0{i + 1}
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-900">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-navy-600 leading-relaxed text-base sm:text-lg">
                      {service.description}
                    </p>
                    <ul className="mt-6 grid sm:grid-cols-2 gap-3.5">
                      {service.features.map((f, j) => (
                        <motion.li
                          key={f}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: j * 0.05 }}
                          className="flex items-start gap-2.5 text-sm sm:text-base text-navy-700 bg-white rounded-xl p-3 border border-slate-100 shadow-2xs"
                        >
                          <span className="mt-0.5 h-5 w-5 rounded-full bg-CareBusiness-100 text-CareBusiness-600 flex items-center justify-center shrink-0">
                            <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 12 12">
                              <path d="M10.28 2.28a.75.75 0 00-1.06-1.06L4.5 5.94 2.78 4.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.06 0l5.25-5.25z" />
                            </svg>
                          </span>
                          <span>{f}</span>
                        </motion.li>
                      ))}
                    </ul>
                    <div className="mt-8 flex flex-wrap items-center gap-3.5">
                      <Link
                        href={`/services/${service.slug}`}
                        className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-CareBusiness-500 to-CareBusiness-600 px-7 py-3.5 font-semibold text-white hover:from-CareBusiness-600 hover:to-CareBusiness-700 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 text-sm sm:text-base"
                      >
                        Learn More <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        href="/free-assessment"
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-6 py-3.5 font-semibold text-slate-700 transition-all text-sm sm:text-base"
                      >
                        Request Assessment
                      </Link>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
