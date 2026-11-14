"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Shield, Heart, Users, Clock, Award, BookOpen,
  CircleCheck, ArrowRight, Star, Sparkles, Quote,
} from "lucide-react";
import { ScrollReveal, ScrollRevealGroup, ScrollRevealItem } from "@/components/ui/ScrollReveal";

const DIFFERENTIATORS = [
  {
    icon: Shield,
    title: "Care Inspectorate & SSSC Regulated",
    desc: "We are fully registered with the Care Inspectorate and our staff are regulated by the Scottish Social Services Council (SSSC). We deliver services that are fully compliant, audited, and safety-checked.",
    gradient: "from-CareBusiness-500 to-CareBusiness-600",
  },
  {
    icon: Users,
    title: "Personalized Carer Matching",
    desc: "We match carers based on personality compatibility, shared interests, and your medical routines. We believe consistency of care is vital to client dignity.",
    gradient: "from-CareBusiness-400 to-gold-400",
  },
  {
    icon: BookOpen,
    title: "Specialist Training Programs",
    desc: "All our carers undergo mandatory skills training plus specialized training in dementia management, safeguarding, and complex health assistance.",
    gradient: "from-gold-400 to-gold-500",
  },
  {
    icon: Clock,
    title: "Flexible Scheduling Options",
    desc: "Care plans need to adapt to life changes. From quick check-ins to round-the-clock live-in support, we adapt packages to meet your evolving needs.",
    gradient: "from-gold-400 to-CareBusiness-500",
  },
  {
    icon: Heart,
    title: "Dedicated Care Planning",
    desc: "We build all care schedules around your personal choices, routines, and preferences, involving your family in every major update.",
    gradient: "from-CareBusiness-500 to-gold-500",
  },
  {
    icon: Award,
    title: "Transparent Care Rates",
    desc: "We believe in transparency. No hidden charges or setup fees. We provide clear invoices and maintain open lines of communication.",
    gradient: "from-CareBusiness-600 to-gold-400",
  },
];

const PROMISES = [
  "Free, no-obligation care assessment at your home",
  "Fully PVG-checked and professionally trained carers",
  "Named care coordinator for every client",
  "Regular care plan reviews and family updates",
  "24/7 on-call support for emergencies",
  "No long-term contracts — flexible arrangements",
  "Same-carer consistency wherever possible",
  "Transparent pricing with no hidden charges",
];

interface Review {
  id: string;
  reviewerName: string;
  relationship: string;
  rating: number;
  title: string | null;
  content: string;
}

function WhyUsReviewSection() {
  const [review, setReview] = useState<Review | null>(null);
  const [loading, setLoading] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    fetch("/api/reviews?approved=true")
      .then((r) => r.json())
      .then((data: Review[]) => {
        if (Array.isArray(data) && data.length > 0) {
          setReview(data[0]);
        }
      })
      .catch(() => { })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return null;

  return (
    <section className="relative bg-white text-navy-900 py-16 overflow-hidden border-y border-navy-100">
      <div className="absolute inset-0 opacity-[0.4] dot-grid-dark" aria-hidden="true" />
      <div className="absolute top-0 right-10 w-72 h-72 bg-CareBusiness-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-10 w-64 h-64 bg-care-500/5 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-site px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {review ? (
            <div className="text-center max-w-3xl mx-auto">
              <div className="flex justify-center gap-1 text-gold-500 mb-5">
                {[...Array(review.rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.92 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: reduceMotion ? 0 : i * 0.05, duration: reduceMotion ? 0 : 0.2 }}
                  >
                    <Star className="h-6 w-6 fill-current" />
                  </motion.div>
                ))}
              </div>
              <Quote className="h-8 w-8 text-CareBusiness-500/20 mx-auto mb-4" />
              <p className="font-display text-2xl sm:text-3xl font-bold max-w-2xl mx-auto text-justify text-navy-900">
                &ldquo;{review.content}&rdquo;
              </p>
              <div className="mt-5 flex items-center justify-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-CareBusiness-500 to-care-500 flex items-center justify-center text-white font-bold text-sm shadow-lg">
                  {review.reviewerName[0]}
                </div>
                <div className="text-left">
                  <p className="font-semibold text-navy-900 text-sm">{review.reviewerName}</p>
                  <p className="text-navy-500 text-xs">{review.relationship}</p>
                </div>
              </div>
              <div className="mt-8">
                <Link
                  href="/reviews"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-CareBusiness-600 hover:text-CareBusiness-700 transition-colors"
                >
                  Read all reviews <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="relative rounded-3xl border border-navy-100 bg-navy-50/20 py-16 px-8 text-center max-w-3xl mx-auto">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-CareBusiness-500/5 via-gold-400/5 to-care-500/5 motion-safe:animate-pulse-soft" />
              <div className="relative">
                <div className="flex justify-center gap-2 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.92, rotate: reduceMotion ? 0 : -8 }}
                      animate={{ opacity: reduceMotion ? 1 : [0.55, 1, 0.55], scale: 1, rotate: 0 }}
                      transition={{
                        delay: reduceMotion ? 0 : i * 0.08,
                        duration: reduceMotion ? 0 : 1.8,
                        repeat: reduceMotion ? 0 : Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut",
                      }}
                    >
                      <Sparkles className="h-7 w-7 text-gold-400" />
                    </motion.div>
                  ))}
                </div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.45, ease: [0.23, 1, 0.32, 1] }}
                >
                  <span className="inline-flex items-center gap-2 rounded-full bg-gold-50 border border-gold-200 px-5 py-2 text-sm font-bold text-gold-700 mb-5 tracking-widest uppercase">
                    <Sparkles className="h-4 w-4" /> Coming Soon
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-navy-900 mt-2">
                    Family Reviews On Their Way
                  </h3>
                  <p className="mt-4 text-navy-600 text-lg max-w-xl mx-auto leading-relaxed">
                    We&apos;re just getting started. As our families share their experiences, their
                    reviews will appear right here. Be the first to leave yours!
                  </p>
                  <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                      href="/reviews"
                      className="clay-btn-primary pressable-lift inline-flex items-center justify-center gap-2 px-7 py-3.5 font-semibold text-white shadow-md hover:shadow-lg"
                    >
                      <Sparkles className="h-5 w-5" />
                      Leave a Review
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}

export default function WhyUsClient() {
  return (
    <>
      {/* Header */}
      <section className="page-header">
        <div className="relative mx-auto max-w-site px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#004aad] bg-blue-50/90 border border-blue-200/70 shadow-xs mb-5"
          >
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#004aad]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#e61937]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]" />
            </span>
            <Shield className="h-3.5 w-3.5 text-[#004aad]" />
            <span>The Double Crown Difference</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-navy-950 tracking-tight"
          >
            Why Choose{" "}
            <span className="bg-gradient-to-r from-[#004aad] via-[#e61937] to-[#f59e0b] bg-clip-text text-transparent">
              Double Crown
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed"
          >
            Choosing a care provider is one of the most important decisions a family can make.
            Here is why families across Ayrshire, Renfrewshire, and Glasgow place their trust in us.
          </motion.p>
        </div>
      </section>

      {/* Differentiators (3D Ceramic Clay Cards) */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <ScrollRevealGroup className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8" staggerDelay={0.08}>
            {DIFFERENTIATORS.map((d, idx) => {
              const lipColor = idx % 3 === 0 
                ? "bg-[#004aad]" 
                : idx % 3 === 1 
                ? "bg-[#e61937]" 
                : "bg-[#f59e0b]";
              const iconBox = idx % 3 === 0 
                ? "bg-blue-50 text-[#004aad] border-blue-100" 
                : idx % 3 === 1 
                ? "bg-red-50 text-[#e61937] border-red-100" 
                : "bg-amber-50 text-[#b45309] border-amber-100";

              return (
                <ScrollRevealItem key={d.title}>
                  <div className="relative rounded-3xl border border-slate-200/90 bg-white p-8 shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 pressable-lift group overflow-hidden h-full flex flex-col">
                    <div className={`absolute top-0 inset-x-0 h-1.5 ${lipColor}`} />
                    <div className={`h-12 w-12 rounded-2xl ${iconBox} border flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform duration-300 mb-5`}>
                      <d.icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-navy-950 mb-2 leading-snug">{d.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed font-normal flex-1">{d.desc}</p>
                  </div>
                </ScrollRevealItem>
              );
            })}
          </ScrollRevealGroup>
        </div>
      </section>

      {/* Our Promise (Cupertino Ceramic Box) */}
      <section className="bg-gradient-to-b from-slate-50 via-white to-slate-50 py-20 sm:py-24 border-t border-slate-100">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <ScrollReveal direction="left">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#004aad] bg-blue-50 border border-blue-100 rounded-full px-3.5 py-1 mb-4 shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#004aad]" />
                Our Quality Guarantee
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-950 tracking-tight leading-tight">
                Our Promise{" "}
                <span className="bg-gradient-to-r from-[#004aad] via-[#e61937] to-[#f59e0b] bg-clip-text text-transparent">
                  to You
                </span>
              </h2>
              <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
                When you choose Double Crown, you are choosing a partner who cares as deeply
                about your family as you do. Here is the standard of excellence you can always count on.
              </p>
              <div className="mt-8">
                <Link
                  href="/contact"
                  className="btn-shimmer pressable-lift inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#004aad] to-[#0066ee] px-7 py-4 font-bold text-white shadow-lg hover:shadow-xl transition-all"
                >
                  <span>Begin Free Consultation</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="bg-white rounded-3xl p-8 sm:p-9 shadow-lg border border-slate-200/90 relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#004aad] via-[#e61937] to-[#f59e0b]" />
                <ul className="space-y-3.5">
                  {PROMISES.map((p, i) => (
                    <motion.li
                      key={p}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-start gap-3 text-sm font-semibold text-slate-800"
                    >
                      <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200/80 flex items-center justify-center shrink-0 mt-0.5">
                        <CircleCheck className="h-3.5 w-3.5" />
                      </div>
                      <span>{p}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>

          {/* Trust in Action Photographic Pod */}
          <div className="mt-16 rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-[0_15px_45px_-15px_rgba(0,0,0,0.06)] overflow-hidden">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 relative h-[260px] sm:h-[320px] rounded-2xl overflow-hidden border border-slate-100 shadow-md">
                <Image
                  src="/images/why-us-trust.jpg"
                  alt="Dignified, compassionate home care support"
                  fill
                  sizes="(max-width: 1024px) 100vw, 550px"
                  className="object-cover"
                />
              </div>
              <div className="lg:col-span-6 text-left space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-bold text-[#004aad]">
                  Compassionate Care You Can Trust
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-950 tracking-tight leading-snug">
                  Building Lasting Bonds of Comfort, Dignity &amp; Respect
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  We match carers not just based on availability, but on personalities, shared interests, and clinical suitability. You receive dedicated consistency with carers who truly listen, understand your routines, and respect your independence.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-xs font-bold text-navy-950">
                  <span className="bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">✓ Consistent Named Carers</span>
                  <span className="bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">✓ Person-Centred Matching</span>
                  <span className="bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">✓ Grade 4 Quality Standard</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regulatory Infographics (Ceramic Pods) */}
      <section className="bg-white py-20 sm:py-24 border-t border-slate-100">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-16">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#004aad] bg-blue-50 border border-blue-100 rounded-full px-3.5 py-1 mb-4 shadow-xs">
              <Shield className="h-3.5 w-3.5 text-[#004aad]" />
              Regulatory Compliance
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-950 tracking-tight">
              Regulated{" "}
              <span className="bg-gradient-to-r from-[#004aad] via-[#e61937] to-[#f59e0b] bg-clip-text text-transparent">
                &amp; Accountable
              </span>
            </h2>
            <p className="mt-4 text-slate-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              As a Scottish care provider, we are regulated by two key statutory authorities ensuring the
              highest standards in social care across Scotland.
            </p>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Care Inspectorate */}
            <ScrollReveal direction="left">
              <div className="relative rounded-3xl border border-slate-200/90 bg-white p-8 sm:p-10 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group">
                <div className="absolute top-0 inset-x-0 h-1.5 bg-[#004aad]" />
                <div className="relative">
                  <div className="p-3 bg-slate-50 rounded-2xl w-fit mb-5 border border-slate-100">
                    <Image src="/images/logos/care-inspectorate.svg" alt="Care Inspectorate" width={180} height={60} className="rounded-lg" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-navy-950">Care Inspectorate</h3>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#004aad]">Scotland&apos;s Independent Care Regulator</p>
                  <p className="mt-4 text-slate-600 leading-relaxed text-sm">
                    The Care Inspectorate regulates and inspects care services in Scotland to ensure they strictly meet the National Health and Social Care Standards.
                  </p>
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    {[
                      { label: "Quality of Care & Support", icon: Heart, color: "text-[#004aad] bg-blue-50" },
                      { label: "Quality of Staffing", icon: Users, color: "text-[#e61937] bg-red-50" },
                      { label: "Quality of Leadership", icon: Award, color: "text-[#b45309] bg-amber-50" },
                      { label: "Quality of Environment", icon: Shield, color: "text-emerald-700 bg-emerald-50" },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center gap-2.5 rounded-xl bg-slate-50 border border-slate-200/70 p-3 hover:border-slate-300 transition-colors">
                        <div className={`p-1.5 rounded-lg ${item.color} shrink-0`}>
                          <item.icon className="h-4 w-4" />
                        </div>
                        <span className="text-xs font-bold text-navy-950">{item.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50/80 border border-emerald-200/70 rounded-xl px-3.5 py-2 w-fit">
                    <CircleCheck className="h-4 w-4 text-emerald-600" />
                    <span>Grade 4 &quot;Good&quot; — Official Reports Published</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* SSSC */}
            <ScrollReveal direction="right">
              <div className="relative rounded-3xl border border-slate-200/90 bg-white p-8 sm:p-10 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group">
                <div className="absolute top-0 inset-x-0 h-1.5 bg-[#e61937]" />
                <div className="relative">
                  <div className="p-3 bg-slate-50 rounded-2xl w-fit mb-5 border border-slate-100">
                    <Image src="/images/logos/sssc.svg" alt="SSSC - Scottish Social Services Council" width={150} height={60} className="rounded-lg" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-navy-950">SSSC</h3>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#e61937]">Scottish Social Services Council</p>
                  <p className="mt-4 text-slate-600 leading-relaxed text-sm">
                    The SSSC is the regulator for the social service workforce in Scotland. All our frontline carers and leaders are registered and PVG-vetted.
                  </p>
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    {[
                      { label: "Registered Workforce", icon: Users, color: "text-[#e61937] bg-red-50" },
                      { label: "Codes of Practice", icon: BookOpen, color: "text-[#004aad] bg-blue-50" },
                      { label: "Continuous Learning", icon: Award, color: "text-[#b45309] bg-amber-50" },
                      { label: "Professional Vetting", icon: CircleCheck, color: "text-emerald-700 bg-emerald-50" },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center gap-2.5 rounded-xl bg-slate-50 border border-slate-200/70 p-3 hover:border-slate-300 transition-colors">
                        <div className={`p-1.5 rounded-lg ${item.color} shrink-0`}>
                          <item.icon className="h-4 w-4" />
                        </div>
                        <span className="text-xs font-bold text-navy-950">{item.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50/80 border border-emerald-200/70 rounded-xl px-3.5 py-2 w-fit">
                    <CircleCheck className="h-4 w-4 text-emerald-600" />
                    <span>100% SSSC Registered &amp; PVG Checked</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Social proof — live reviews or Coming Soon */}
      <WhyUsReviewSection />
    </>
  );
}

