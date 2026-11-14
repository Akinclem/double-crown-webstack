"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Phone, CircleCheck, Shield, Sparkles, CheckCircle2, Award } from "lucide-react";
import { SERVICES, SITE } from "@/lib/constants";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface Props {
  params: { slug: string };
}

export default function ServiceDetailClient({ params }: Props) {
  const service = SERVICES.find((s) => s.slug === params.slug);
  if (!service) {
    return (
      <div className="py-32 text-center bg-slate-50">
        <h1 className="font-display text-4xl font-extrabold text-navy-950">Service Not Found</h1>
        <Link href="/services" className="mt-4 inline-block font-bold text-[#004aad] hover:underline">
          &larr; Back to Services
        </Link>
      </div>
    );
  }

  const idx = SERVICES.findIndex((s) => s.slug === params.slug);
  const prev = idx > 0 ? SERVICES[idx - 1] : null;
  const next = idx < SERVICES.length - 1 ? SERVICES[idx + 1] : null;

  return (
    <>
      {/* Header */}
      <section className="page-header">
        <div className="relative mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-600 hover:text-[#004aad] mb-6 transition-colors bg-white/80 border border-slate-200/80 px-3.5 py-1.5 rounded-full shadow-sm"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to All Services
            </Link>
          </motion.div>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-bold text-[#004aad]">
              <Sparkles className="h-3.5 w-3.5 text-[#f59e0b]" /> Person-Centred Scottish Care
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 border border-slate-200 px-3 py-1 text-xs font-bold text-slate-700">
              <Award className="h-3.5 w-3.5 text-[#e61937]" /> Care Inspectorate Grade 4
            </span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl font-extrabold text-navy-950 tracking-tight"
          >
            {service.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-slate-600 max-w-2xl font-medium leading-relaxed"
          >
            {service.shortDesc}
          </motion.p>
        </div>
      </section>

      {/* Hero Image in Ceramic Bezel */}
      <section className="bg-slate-50/60 pt-8 sm:pt-12 pb-6">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="p-2.5 sm:p-3.5 bg-white rounded-3xl border border-slate-200/80 shadow-[0_12px_40px_-15px_rgba(0,0,0,0.08)]">
              <div className="relative w-full aspect-[21/9] rounded-2xl overflow-hidden group">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-103"
                  sizes="100vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/25 to-transparent" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Content */}
      <section className="bg-slate-50/60 py-12 sm:py-16 border-b border-slate-100">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-10 items-start">
            {/* Main Service Details Card */}
            <ScrollReveal direction="left" className="lg:col-span-2 space-y-8">
              <div className="relative bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-[0_10px_35px_-12px_rgba(0,0,0,0.05)] overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#004aad] to-blue-500" />
                
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-950 tracking-tight mb-4">
                  About {service.title}
                </h2>
                <p className="text-slate-600 leading-relaxed text-base sm:text-lg font-normal">
                  {service.description}
                </p>

                <h3 className="font-display text-xl font-bold text-navy-950 mt-10 mb-6 tracking-tight flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#004aad]" />
                  What This Service Includes
                </h3>

                <ul className="grid sm:grid-cols-2 gap-4">
                  {service.features.map((f, i) => (
                    <motion.li
                      key={f}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/70"
                    >
                      <CircleCheck className="h-5 w-5 text-[#004aad] shrink-0 mt-0.5" />
                      <span className="text-slate-700 text-sm font-medium leading-snug">{f}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Our Quality Promise */}
              <div className="relative bg-white rounded-3xl p-8 border border-slate-200/80 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.05)] overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#e61937] to-rose-500" />
                <h3 className="font-display text-lg font-bold text-navy-950 mb-2">Our Standard of Delivery</h3>
                <p className="text-slate-600 text-sm leading-relaxed font-normal">
                  All care packages are tailored in direct consultation with the individual, family members, and health professionals. Our staff undergo enhanced PVG screening and regular professional development aligned with Care Inspectorate and SSSC codes of practice.
                </p>
              </div>
            </ScrollReveal>

            {/* Sidebar */}
            <ScrollReveal direction="right" className="space-y-6">
              {/* Arrange Service Card */}
              <div className="relative bg-white rounded-3xl p-7 sm:p-8 border border-slate-200/80 shadow-[0_10px_35px_-12px_rgba(0,0,0,0.06)] overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#004aad] via-[#e61937] to-[#f59e0b]" />

                <h3 className="font-display text-xl font-bold text-navy-950 mb-3 tracking-tight">
                  Arrange This Service
                </h3>
                <p className="text-sm text-slate-600 mb-6 leading-relaxed font-normal">
                  Book a free, no-obligation home assessment. Our care coordinators will visit you to understand your specific requirements and design a bespoke care plan.
                </p>
                <Link
                  href="/contact"
                  className="w-full clay-btn-primary pressable-lift inline-flex items-center justify-center gap-2 px-5 py-3.5 font-bold text-white shadow-md text-sm"
                >
                  Request Free Assessment <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 font-bold text-slate-800 hover:bg-slate-100 transition-colors text-sm"
                >
                  <Phone className="h-4 w-4 text-[#004aad]" />
                  {SITE.phoneDisplay}
                </a>
              </div>

              {/* Regulatory Card */}
              <div className="relative bg-white rounded-3xl p-7 border border-slate-200/80 shadow-[0_10px_35px_-12px_rgba(0,0,0,0.06)] overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#f59e0b] to-amber-500" />
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="h-9 w-9 rounded-xl bg-amber-50 text-[#f59e0b] flex items-center justify-center shrink-0 shadow-inner">
                    <Shield className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-display text-base font-bold text-navy-950">Care Inspectorate Regulated</h4>
                    <p className="text-xs text-slate-500">Grade 4 &middot; &quot;Good&quot; Standard</p>
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  Double Crown Healthcare Limited (Registration CS2025000100) is officially registered and inspected. All carers are SSSC-registered and PVG scheme cleared.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Prev/Next navigation */}
      <section className="bg-white border-t border-slate-100 py-10">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8 flex justify-between items-center gap-4">
          {prev ? (
            <Link
              href={`/services/${prev.slug}`}
              className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-[#004aad] group transition-colors"
            >
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" /> {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/services/${next.slug}`}
              className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-[#004aad] group transition-colors"
            >
              {next.title} <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          ) : (
            <span />
          )}
        </div>
      </section>
    </>
  );
}


