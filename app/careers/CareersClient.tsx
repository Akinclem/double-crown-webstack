"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Award, Clock, TrendingUp, Users, CircleCheck, ArrowRight, Sparkles, MapPin, Briefcase, ShieldCheck } from "lucide-react";
import { ScrollReveal, ScrollRevealGroup, ScrollRevealItem } from "@/components/ui/ScrollReveal";

const BENEFITS = [
  { icon: TrendingUp, title: "Competitive Pay", desc: "Above industry-average rates with regular performance & pay reviews.", accent: "blue" },
  { icon: Award, title: "Fully Paid Training", desc: "Full induction, ongoing SVQ/CPD support, and specialist certifications.", accent: "red" },
  { icon: Clock, title: "Flexible Working", desc: "Full-time, part-time, and weekend shifts designed to suit your lifestyle.", accent: "gold" },
  { icon: Heart, title: "Supportive Leadership", desc: "Dedicated care coordinators and 24/7 on-call manager assistance.", accent: "blue" },
  { icon: Users, title: "Career Progression", desc: "Structured pathways from carer to senior carer, QA lead, and care manager.", accent: "red" },
  { icon: CircleCheck, title: "Mileage & Pension", desc: "Workplace pension contributions, travel time, and generous mileage allowance.", accent: "gold" },
];

interface JobListing {
  id: string;
  title: string;
  slug: string;
  type: string;
  location: string;
  description: string;
  active: boolean;
  requiresSSSC: boolean;
  preferredQualifications: string | null;
  createdAt: string;
  updatedAt: string;
}

export default function CareersClient({ initialJobs }: { initialJobs: JobListing[] }) {
  return (
    <>
      {/* Header */}
      <section className="page-header">
        <div className="relative mx-auto max-w-site px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-4 py-1.5 text-xs sm:text-sm font-bold text-[#004aad] mb-6 shadow-sm"
          >
            <Sparkles className="h-4 w-4 text-[#f59e0b]" />
            Now Hiring Across Scotland &middot; SSSC Registered Employer
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl font-extrabold text-navy-950 tracking-tight"
          >
            Join Double Crown Healthcare
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto font-medium leading-relaxed"
          >
            Make a genuine, lasting difference in people&apos;s lives. We are looking for compassionate,
            dedicated professionals who share our commitment to person-centred care.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-wrap justify-center gap-4"
          >
            <Link
              href="#openings"
              className="clay-btn-primary pressable-lift inline-flex items-center gap-2 px-7 py-3.5 font-bold text-white shadow-lg text-sm"
            >
              View Open Roles <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/careers/apply"
              className="rounded-xl border border-slate-200 bg-white px-7 py-3.5 font-bold text-slate-800 hover:bg-slate-50 transition-all shadow-sm text-sm"
            >
              Send Speculative CV
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why work with us - 3D Ceramic Benefits */}
      <section className="bg-slate-50/60 py-20 sm:py-24 border-b border-slate-100">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-14">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-4 py-1 text-xs font-bold text-[#004aad] mb-3">
              Team Culture &amp; Rewards
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
              Why Work <span className="bg-gradient-to-r from-[#004aad] via-[#e61937] to-[#f59e0b] bg-clip-text text-transparent">With Us</span>
            </h2>
            <p className="mt-4 text-slate-600 text-lg max-w-2xl mx-auto font-normal">
              We invest deeply in our care team because exceptional client support begins with valued, supported carers.
            </p>
          </ScrollReveal>

          <ScrollRevealGroup className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
            {BENEFITS.map((b, i) => {
              const lipColor = b.accent === "blue" 
                ? "from-[#004aad] to-blue-500" 
                : b.accent === "red" 
                  ? "from-[#e61937] to-rose-500" 
                  : "from-[#f59e0b] to-amber-500";
              const iconBg = b.accent === "blue"
                ? "bg-gradient-to-br from-[#004aad] to-blue-600 shadow-blue-500/25"
                : b.accent === "red"
                  ? "bg-gradient-to-br from-[#e61937] to-rose-600 shadow-rose-500/25"
                  : "bg-gradient-to-br from-[#f59e0b] to-amber-600 shadow-amber-500/25";

              return (
                <ScrollRevealItem key={b.title}>
                  <div className="relative bg-white rounded-3xl p-7 border border-slate-200/80 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.05)] hover:shadow-[0_16px_40px_-12px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 group overflow-hidden h-full flex flex-col justify-between">
                    <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${lipColor}`} />
                    
                    <div>
                      <div className={`h-12 w-12 rounded-2xl ${iconBg} text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300 mb-5`}>
                        <b.icon className="h-6 w-6" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-navy-950 tracking-tight">{b.title}</h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed font-normal">{b.desc}</p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center text-xs font-semibold text-slate-400">
                      Benefit &middot; 0{i + 1}
                    </div>
                  </div>
                </ScrollRevealItem>
              );
            })}
          </ScrollRevealGroup>

          {/* Team Photo Culture Showcase */}
          <div className="mt-16 relative rounded-3xl bg-gradient-to-b from-white to-slate-50 border border-slate-200/90 p-8 sm:p-10 shadow-[0_15px_45px_-15px_rgba(0,0,0,0.06)] overflow-hidden">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 relative h-[280px] sm:h-[340px] rounded-2xl overflow-hidden border border-slate-200/80 shadow-md">
                <Image
                  src="/images/careers-team.jpg"
                  alt="Double Crown Healthcare Team Members"
                  fill
                  sizes="(max-width: 1024px) 100vw, 500px"
                  className="object-cover"
                />
              </div>
              <div className="lg:col-span-6 text-left space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-rose-50 border border-rose-200 px-3.5 py-1 text-xs font-bold text-[#e61937]">
                  People-First Culture
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-950 tracking-tight leading-snug">
                  Work With a Team That Truly Values and Supports You
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  At Double Crown Healthcare, you are never just a number. Our management provides hands-on mentorship, paid travel allowances, mental health support, and clear pathways to SVQ Level 3 and supervisory roles.
                </p>
                <div className="pt-2 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm">
                    ✨ Full Scottish Induction
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm">
                    🛡️ PVG Scheme Covered
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm">
                    📈 Funded SVQ Certifications
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Open roles */}
      <section id="openings" className="bg-white py-20 sm:py-24 scroll-mt-20 border-b border-slate-100">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-14">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-4 py-1 text-xs font-bold text-[#004aad] mb-3">
              Current Vacancies
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
              Open Care <span className="bg-gradient-to-r from-[#004aad] to-blue-600 bg-clip-text text-transparent">Positions</span>
            </h2>
            <p className="mt-4 text-slate-600 text-lg max-w-2xl mx-auto font-normal">
              Explore our current vacancies across Scotland. We provide full induction, PVG support, and ongoing career progression.
            </p>
          </ScrollReveal>

          <ScrollRevealGroup className="grid lg:grid-cols-2 gap-6 w-full" staggerDelay={0.1}>
            {initialJobs.map((role) => (
              <ScrollRevealItem key={role.id || role.title}>
                <div className="relative bg-white rounded-3xl p-7 sm:p-8 border border-slate-200/80 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.05)] hover:shadow-lg transition-all duration-300 overflow-hidden group h-full flex flex-col justify-between">
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#004aad] to-blue-500" />
                  
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 h-full">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-bold text-[#004aad]">
                          <Briefcase className="h-3.5 w-3.5" />
                          {role.type}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
                          <MapPin className="h-3.5 w-3.5 text-slate-500" />
                          {role.location}
                        </span>
                        {role.requiresSSSC && (
                          <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-bold text-[#b45309]">
                            <ShieldCheck className="h-3.5 w-3.5" />
                            SSSC Required
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-xl font-bold text-navy-950 tracking-tight">
                        {role.title}
                      </h3>

                      <p className="text-sm text-slate-600 line-clamp-2 font-normal leading-relaxed">
                        {role.description}
                      </p>
                    </div>

                    <Link
                      href={`/careers/apply?role=${encodeURIComponent(role.title)}`}
                      className="shrink-0 clay-btn-primary pressable-lift inline-flex items-center justify-center gap-2 px-6 py-3 font-bold text-white shadow-md text-sm"
                    >
                      Apply Now <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </ScrollRevealItem>
            ))}

            {initialJobs.length === 0 && (
              <div className="col-span-full text-center py-12 bg-slate-50 rounded-3xl border border-slate-200">
                <p className="text-slate-600 font-medium">No open positions currently listed.</p>
                <Link
                  href="/careers/apply"
                  className="mt-4 inline-block text-sm font-bold text-[#004aad] hover:underline"
                >
                  Submit a speculative application &rarr;
                </Link>
              </div>
            )}
          </ScrollRevealGroup>
        </div>
      </section>

      {/* CTA - Cupertino Ceramic Panel */}
      <section className="bg-slate-50/60 py-16 sm:py-20">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-white border border-slate-200/90 p-8 sm:p-12 shadow-[0_15px_45px_-15px_rgba(0,0,0,0.07)] text-center overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#004aad] via-[#e61937] to-[#f59e0b]" />
            
            <ScrollReveal className="relative z-10 max-w-2xl mx-auto">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-950 tracking-tight">
                Ready to Build Your Career in Care?
              </h2>
              <p className="mt-4 text-slate-600 text-base leading-relaxed">
                Whether you are an experienced senior care worker or taking your first steps in health and social care, we provide the mentorship, competitive pay, and training you need.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  href="/careers/apply"
                  className="clay-btn-primary pressable-lift inline-flex items-center gap-2 px-7 py-3.5 font-bold text-white shadow-lg text-sm"
                >
                  Apply Online Today <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
