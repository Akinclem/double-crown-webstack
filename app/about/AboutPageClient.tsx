"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  Heart,
  Award,
  Users,
  Target,
  Eye,
  Clock,
  CheckCircle2,
  Sparkles,
  Building2,
  UserCheck,
  Crown,
  Briefcase,
  ClipboardCheck,
  UserCog,
  CalendarClock,
  HeartHandshake,
  FileCheck2,
  GraduationCap,
  ArrowDownUp,
  Activity,
  Lock,
} from "lucide-react";
import { ScrollReveal, ScrollRevealGroup, ScrollRevealItem } from "@/components/ui/ScrollReveal";

const ICON_MAP: Record<string, React.ElementType> = { Shield, Heart, Award, Users, Target, Eye, Clock };

interface OrgNode {
  id: string;
  code: string;
  role: string;
  tierLabel: string;
  pillar: "executive" | "registered" | "quality" | "operations" | "compliance" | "frontline";
  reportsTo: string;
   oversees: string;
  summary: string;
  accountabilities: string[];
  badgeColor: string;
  accentGradient: string;
  Icon: React.ElementType;
}

const ORG_NODES: Record<string, OrgNode> = {
  director: {
    id: "director",
    code: "T1",
    role: "Director / Provider",
    tierLabel: "Executive Board & Statutory Governance",
    pillar: "executive",
    reportsTo: "Board of Directors & Care Inspectorate Scotland",
    oversees: "Registered Manager & Corporate Governance",
    summary:
      "Holds ultimate statutory, financial, and corporate accountability for Double Crown Healthcare Limited (SC736903) and Care Inspectorate registration (CS2025000100).",
    accountabilities: [
      "Corporate Strategy & Statutory Compliance",
      "Financial Resourcing & Clinical Investment",
      "Provider-Level Care Inspectorate Accountability",
      "Board-Level Risk & Safeguarding Governance",
    ],
    badgeColor: "bg-[#004aad] text-white",
    accentGradient: "from-[#004aad] via-blue-600 to-sky-500",
    Icon: Crown,
  },
  registeredManager: {
    id: "registeredManager",
    code: "T2",
    role: "Registered Manager",
    tierLabel: "Registered Clinical & Operational Command",
    pillar: "registered",
    reportsTo: "Director / Provider (T1)",
    oversees: "Quality Assurance, Operations & Compliance Pillars",
    summary:
      "Holds statutory operational command of regulated care delivery, safeguarding oversight, clinical governance, and multidisciplinary workforce leadership.",
    accountabilities: [
      "Care Inspectorate Registered Manager Duties",
      "Designated Adult Support & Protection (ASP) Lead",
      "Clinical Sign-Off on Complex & Live-In Care Plans",
      "Direct Command of QA, Deputy & Compliance Leads",
    ],
    badgeColor: "bg-blue-600 text-white",
    accentGradient: "from-blue-600 via-[#004aad] to-indigo-600",
    Icon: Briefcase,
  },
  qaManager: {
    id: "qaManager",
    code: "T3",
    role: "Quality Assurance Manager",
    tierLabel: "Clinical Governance & Audit Lead",
    pillar: "quality",
    reportsTo: "Registered Manager (T2)",
    oversees: "Training & Quality Lead (TL) · Care Plan Audits",
    summary:
      "Drives continuous clinical improvement, Care Inspectorate Grade 4+ quality audits, family feedback reviews, and incident root-cause governance.",
    accountabilities: [
      "Monthly Care Plan & MAR Chart Clinical Audits",
      "Care Inspectorate Quality Framework Alignment",
      "Client & Family Satisfaction Governance",
      "Incident, Complaints & Continuous Improvement",
    ],
    badgeColor: "bg-amber-500 text-white",
    accentGradient: "from-[#f59e0b] to-amber-600",
    Icon: ClipboardCheck,
  },
  deputyManager: {
    id: "deputyManager",
    code: "T4",
    role: "Deputy Manager",
    tierLabel: "Operational Delivery & Escalation Lead",
    pillar: "operations",
    reportsTo: "Registered Manager (T2)",
    oversees: "Care Coordinators (T5) & Frontline Care Teams (T6)",
    summary:
      "Commands daily care operations, home risk assessments, rapid hospital-discharge onboarding, and deputy safeguarding across all delivery regions.",
    accountabilities: [
      "Initial Home Care & Environmental Risk Assessments",
      "24/7 On-Call Clinical & Operational Escalation",
      "Direct Supervision of Regional Care Coordinators",
      "Multi-Disciplinary NHS & Social Work Liaison",
    ],
    badgeColor: "bg-[#004aad] text-white",
    accentGradient: "from-[#004aad] to-blue-500",
    Icon: UserCog,
  },
  complianceOfficer: {
    id: "complianceOfficer",
    code: "QA",
    role: "Admin & Compliance Officer",
    tierLabel: "Regulatory Vetting & Workforce Governance",
    pillar: "compliance",
    reportsTo: "Registered Manager (T2)",
    oversees: "PVG, SSSC & Statutory Personnel Compliance",
    summary:
      "Maintains strict pre-employment vetting, Disclosure Scotland PVG clearance, SSSC registration tracking, and UK GDPR information governance.",
    accountabilities: [
      "Enhanced Disclosure Scotland (PVG) Vetting",
      "SSSC Registration & Qualification Monitoring",
      "Safer Recruitment & Right-to-Work Audits",
      "UK GDPR Data Security & Regulatory Archiving",
    ],
    badgeColor: "bg-emerald-600 text-white",
    accentGradient: "from-emerald-500 to-teal-600",
    Icon: FileCheck2,
  },
  trainingLead: {
    id: "trainingLead",
    code: "TL",
    role: "Training & Quality Lead",
    tierLabel: "Workforce Development & Competency",
    pillar: "quality",
    reportsTo: "Quality Assurance Manager (T3)",
    oversees: "Frontline Care Workforce Competency (T6)",
    summary:
      "Delivers mandatory induction, practical moving & handling assessments, medication administration competency, and specialist dementia/complex training.",
    accountabilities: [
      "SSSC-Aligned Staff Induction & Shadowing",
      "Practical Moving & Assistance Competency Sign-Off",
      "Medication Administration (MAR) Certification",
      "Specialist Dementia, PEG & Stoma Care Training",
    ],
    badgeColor: "bg-[#e61937] text-white",
    accentGradient: "from-[#e61937] to-rose-600",
    Icon: GraduationCap,
  },
  careCoordinators: {
    id: "careCoordinators",
    code: "T5",
    role: "Care Coordinators",
    tierLabel: "Regional Rota & Continuity Control",
    pillar: "operations",
    reportsTo: "Deputy Manager (T4)",
    oversees: "Senior Carers & Care Workers (T6)",
    summary:
      "Named regional coordinators managing carer-to-client personality matching, call-time continuity, real-time visit monitoring, and family updates.",
    accountabilities: [
      "Named Coordinator for Every Client & Family",
      "Rota Continuity & Zero-Missed-Visit Monitoring",
      "Carer-to-Client Personality & Skill Matching",
      "Rapid Cover Deployment Across Renfrewshire & Ayrshire",
    ],
    badgeColor: "bg-sky-600 text-white",
    accentGradient: "from-sky-500 to-blue-600",
    Icon: CalendarClock,
  },
  careWorkers: {
    id: "careWorkers",
    code: "T6",
    role: "Senior Carers & Care Workers",
    tierLabel: "SSSC-Registered Frontline Care Delivery",
    pillar: "frontline",
    reportsTo: "Care Coordinators (T5) · Audited by QA & Training (T3/TL)",
    oversees: "Direct Person-Centred Support in Clients' Homes",
    summary:
      "PVG-vetted, SSSC-registered care professionals delivering dignified domiciliary, live-in, dementia, respite, and complex care across Scotland.",
    accountabilities: [
      "Person-Centred Domiciliary & Live-In Care Delivery",
      "Dignified Personal Care, Nutrition & Medication Support",
      "Real-Time Daily Care Notes & Wellbeing Observation",
      "Immediate Safeguarding & Health Change Escalation",
    ],
    badgeColor: "bg-gradient-to-r from-[#004aad] to-[#e61937] text-white",
    accentGradient: "from-[#004aad] via-[#e61937] to-[#f59e0b]",
    Icon: HeartHandshake,
  },
};

interface AboutPageClientProps {
  values: { icon: string; title: string; desc: string; gradient: string }[];
  timeline: { year: string; desc: string }[];
  teamStructure: { role: string; accent: string; width: string }[];
  siteName: string;
  tagline: string;
}

export function AboutPageClient({ values, timeline }: AboutPageClientProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>("director");
  const activeNode = ORG_NODES[selectedNodeId] ?? ORG_NODES.director;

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
            Scottish Care Provider &middot; SSSC Registered Workforce
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl font-extrabold text-navy-950 tracking-tight"
          >
            About Double Crown Healthcare
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto font-medium leading-relaxed"
          >
            A premier Scottish care service built around dignity, compassion, and dependable person-centred support.
          </motion.p>
        </div>
      </section>

      {/* Mission & Vision - 3D Ceramic Cards */}
      <section className="bg-slate-50/60 py-16 sm:py-24 border-b border-slate-100">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">
            {/* Card 1: Who We Are */}
            <ScrollReveal direction="left">
              <div className="relative bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-[0_12px_40px_-15px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_50px_-15px_rgba(0,74,173,0.12)] transition-all duration-300 h-full flex flex-col justify-between overflow-hidden group">
                {/* Brand top lip: Crown Blue */}
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#004aad] to-blue-500" />
                
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-100 px-3.5 py-1 text-xs font-bold text-[#004aad]">
                      <Target className="h-3.5 w-3.5" />
                      Who We Are
                    </div>
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      SC736903 &middot; Scotland
                    </span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-950 mb-4 tracking-tight leading-snug">
                    A care provider committed to{" "}
                    <span className="bg-gradient-to-r from-[#004aad] to-blue-600 bg-clip-text text-transparent">
                      person-centred support
                    </span>
                  </h2>

                  <p className="text-slate-600 leading-relaxed font-normal text-base sm:text-lg">
                    We are a dedicated Scottish care provider delivering compassionate, person-centred support for individuals
                    who require assistance to live safely, comfortably, and independently at home.
                  </p>

                  <p className="mt-4 text-slate-600 leading-relaxed font-normal text-base sm:text-lg">
                    Our work is anchored in the foundational belief that outstanding care not only meets essential practical needs, but also preserves dignity, fosters autonomy, and nurtures lasting, trusting relationships with the individuals and families we serve.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-slate-100/80 rounded-lg px-3 py-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#004aad]" />
                    Scottish Registered
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-slate-100/80 rounded-lg px-3 py-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#004aad]" />
                    Care Inspectorate Regulated
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-slate-100/80 rounded-lg px-3 py-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#004aad]" />
                    SSSC Compliant
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Card 2: Our Approach */}
            <ScrollReveal direction="right">
              <div className="relative bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-[0_12px_40px_-15px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_50px_-15px_rgba(230,25,55,0.12)] transition-all duration-300 h-full flex flex-col justify-between overflow-hidden group">
                {/* Brand top lip: Royal Red & Crown Gold */}
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#e61937] via-rose-500 to-[#f59e0b]" />

                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="inline-flex items-center gap-2 rounded-full bg-rose-50 border border-rose-100 px-3.5 py-1 text-xs font-bold text-[#e61937]">
                      <Eye className="h-3.5 w-3.5" />
                      Our Approach
                    </div>
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Grade 4 &middot; &quot;Good&quot; Standard
                    </span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-950 mb-4 tracking-tight leading-snug">
                    We start by{" "}
                    <span className="bg-gradient-to-r from-[#e61937] to-[#f59e0b] bg-clip-text text-transparent">
                      listening to what matters to you
                    </span>
                  </h2>

                  <p className="text-slate-600 leading-relaxed font-normal text-base sm:text-lg">
                    Every individual brings unique routines, personal preferences, cultural priorities, and specific health needs. We take the time to listen and deeply understand before any care delivery begins.
                  </p>

                  <p className="mt-4 text-slate-600 leading-relaxed font-normal text-base sm:text-lg">
                    From there, we co-design bespoke care plans that are respectful, consistent, and responsive to life’s changes — ensuring individuals and their loved ones remain informed, reassured, and in complete control.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-slate-100/80 rounded-lg px-3 py-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#e61937]" />
                    Bespoke Care Plans
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-slate-100/80 rounded-lg px-3 py-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#f59e0b]" />
                    Direct Family Communication
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-slate-100/80 rounded-lg px-3 py-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#e61937]" />
                    24/7 On-Call Support
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Brand Emblem & Scottish Heritage Showcase */}
      <section className="bg-white py-16 sm:py-20 relative overflow-hidden">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-b from-slate-50 via-white to-slate-50/80 border border-slate-200/90 p-8 sm:p-12 shadow-[0_15px_45px_-15px_rgba(0,0,0,0.07)] text-center overflow-hidden">
            {/* Ambient specular highlight */}
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-b from-[#004aad]/10 via-[#f59e0b]/5 to-transparent rounded-full blur-3xl pointer-events-none" />
            
            <ScrollReveal className="relative z-10 flex flex-col items-center w-full">
              {/* Emblem frame */}
              <div className="relative p-6 sm:p-8 rounded-3xl bg-white/90 border border-slate-200/80 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.08)] mb-8">
                <span className="theme-show-when-light items-center justify-center">
                  <Image
                    src="/care_logo.png"
                    alt="Double Crown Healthcare"
                    width={340}
                    height={340}
                    className="w-48 sm:w-64 md:w-72 h-auto drop-shadow-md"
                    priority
                  />
                </span>
                <span className="theme-show-when-dark items-center justify-center">
                  <Image
                    src="/care_logo_dark.png"
                    alt="Double Crown Healthcare"
                    width={340}
                    height={340}
                    className="w-48 sm:w-64 md:w-72 h-auto drop-shadow-md"
                    priority
                  />
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-950 tracking-tight">
                Double Crown Healthcare Limited
              </h3>
              <p className="mt-2 text-slate-600 max-w-2xl text-base font-normal">
                Committed to delivering safe, dignified, and exceptional care across Scotland.
              </p>

              {/* 3 Pillar Badges */}
              <div className="mt-8 grid sm:grid-cols-3 gap-6 w-full">
                <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm text-left">
                  <div className="h-10 w-10 rounded-xl bg-blue-50 text-[#004aad] flex items-center justify-center mb-3 shadow-inner">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Company Number</h4>
                  <p className="text-base font-bold text-navy-950 mt-0.5">SC736903</p>
                  <p className="text-xs text-slate-500 mt-1">Incorporated in Scotland</p>
                </div>

                <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm text-left">
                  <div className="h-10 w-10 rounded-xl bg-amber-50 text-[#f59e0b] flex items-center justify-center mb-3 shadow-inner">
                    <Award className="h-5 w-5" />
                  </div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Care Inspectorate</h4>
                  <p className="text-base font-bold text-navy-950 mt-0.5">Grade 4 &middot; Good</p>
                  <p className="text-xs text-slate-500 mt-1">Reg. CS2025000100</p>
                </div>

                <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm text-left">
                  <div className="h-10 w-10 rounded-xl bg-rose-50 text-[#e61937] flex items-center justify-center mb-3 shadow-inner">
                    <UserCheck className="h-5 w-5" />
                  </div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Staff Standard</h4>
                  <p className="text-base font-bold text-navy-950 mt-0.5">SSSC Registered</p>
                  <p className="text-xs text-slate-500 mt-1">Enhanced PVG Cleared</p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Team in Action Showcase */}
          <div className="mt-16 relative rounded-3xl bg-white border border-slate-200/90 p-8 sm:p-12 shadow-[0_15px_45px_-15px_rgba(0,0,0,0.06)] overflow-hidden">
            <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-gradient-to-br from-[#004aad]/10 via-[#f59e0b]/10 to-transparent rounded-full blur-3xl pointer-events-none" />
            <div className="grid lg:grid-cols-12 gap-10 items-center relative z-10">
              <div className="lg:col-span-5 text-left">
                <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-3.5 py-1 text-xs font-bold text-[#004aad] mb-4">
                  Scottish Care Coordination
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-950 tracking-tight leading-tight">
                  Experienced Leadership &amp; Dedicated Care Coordinators
                </h3>
                <p className="mt-4 text-slate-600 leading-relaxed text-base">
                  Every care package at Double Crown Healthcare is supported by named care coordinators and registered managers who actively review care plans, communicate with families, and ensure seamless continuity across Ayrshire, Renfrewshire, and Glasgow.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200/80 rounded-xl px-3.5 py-2">
                    <CheckCircle2 className="h-4 w-4 text-[#004aad]" />
                    Named Care Coordinator
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200/80 rounded-xl px-3.5 py-2">
                    <CheckCircle2 className="h-4 w-4 text-[#f59e0b]" />
                    SSSC Registered Workforce
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7">
                <div className="relative h-[320px] sm:h-[380px] rounded-2xl overflow-hidden border-2 border-slate-100 shadow-[0_12px_35px_-10px_rgba(0,0,0,0.12)]">
                  <Image
                    src="/images/about-team.jpg"
                    alt="Double Crown Healthcare Coordination and Leadership Team"
                    fill
                    sizes="(max-width: 1024px) 100vw, 600px"
                    className="object-cover"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-navy-950/80 via-navy-950/40 to-transparent p-4 sm:p-5 text-left">
                    <p className="text-xs font-medium text-slate-200">
                      Double Crown Care Coordination &amp; QA Team reviewing Scottish Care Inspectorate compliance
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-slate-50/60 py-20 sm:py-24 border-y border-slate-100">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-14">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-4 py-1 text-xs font-bold text-[#004aad] mb-3">
              Guiding Principles
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
              Our Core <span className="bg-gradient-to-r from-[#004aad] via-[#e61937] to-[#f59e0b] bg-clip-text text-transparent">Values</span>
            </h2>
            <p className="mt-4 text-slate-600 text-lg max-w-2xl mx-auto font-normal">
              These six core values shape every interaction, care plan, and standard we uphold.
            </p>
          </ScrollReveal>
          
          <ScrollRevealGroup className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
            {values.map((v, i) => {
              const Icon = ICON_MAP[v.icon] || Heart;
              const lipColor = i % 3 === 0 
                ? "from-[#004aad] to-blue-500" 
                : i % 3 === 1 
                  ? "from-[#e61937] to-rose-500" 
                  : "from-[#f59e0b] to-amber-500";
              const iconBg = i % 3 === 0
                ? "bg-gradient-to-br from-[#004aad] to-blue-600 shadow-blue-500/25"
                : i % 3 === 1
                  ? "bg-gradient-to-br from-[#e61937] to-rose-600 shadow-rose-500/25"
                  : "bg-gradient-to-br from-[#f59e0b] to-amber-600 shadow-amber-500/25";

              return (
                <ScrollRevealItem key={v.title}>
                  <div className="relative bg-white rounded-3xl p-8 border border-slate-200/80 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.05)] hover:shadow-[0_16px_40px_-12px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 group overflow-hidden h-full flex flex-col justify-between">
                    <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${lipColor}`} />
                    
                    <div>
                      <div className={`h-13 w-13 rounded-2xl ${iconBg} text-white flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="mt-5 font-display text-xl font-bold text-navy-950 tracking-tight">{v.title}</h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed font-normal">{v.desc}</p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center text-xs font-semibold text-slate-400">
                      Standard &middot; {i + 1} of {values.length}
                    </div>
                  </div>
                </ScrollRevealItem>
              );
            })}
          </ScrollRevealGroup>
        </div>
      </section>

      {/* Organisational Structure — Enterprise Governance & Power Flowchart */}
      <section className="bg-white py-20 sm:py-28 border-b border-slate-100 relative overflow-hidden">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-12">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-4 py-1.5 text-xs font-bold text-[#004aad] mb-3 shadow-2xs">
              <ArrowDownUp className="h-3.5 w-3.5 text-[#004aad]" />
              Clear Accountability &amp; Command Chain
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-950 tracking-tight">
              Our Governance &amp;{" "}
              <span className="bg-gradient-to-r from-[#004aad] via-[#e61937] to-[#f59e0b] bg-clip-text text-transparent">
                Team Structure
              </span>
            </h2>
            <p className="mt-4 text-slate-600 text-base sm:text-lg max-w-3xl mx-auto font-normal leading-relaxed">
              An enterprise clinical governance and command architecture designed for strict Care Inspectorate accountability, multi-layered quality assurance, and rapid frontline escalation.
            </p>

            {/* Governance Flow Legend */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-xs font-bold text-slate-700">
              <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 border border-slate-200/90 px-3.5 py-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#004aad] ring-4 ring-blue-500/20" />
                Statutory Command &amp; Delegation
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 border border-slate-200/90 px-3.5 py-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#f59e0b] ring-4 ring-amber-500/20" />
                Quality Audit &amp; Clinical Oversight
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 border border-slate-200/90 px-3.5 py-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#e61937] ring-4 ring-rose-500/20" />
                24/7 Safeguarding Escalation Line
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 border border-slate-200/90 px-3.5 py-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20" />
                PVG &amp; SSSC Workforce Vetting
              </span>
            </div>
          </ScrollReveal>

          {/* Enterprise Flowchart Canvas */}
          <div className="relative rounded-3xl bg-slate-50/70 border border-slate-200/90 p-5 sm:p-8 lg:p-12 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.08)]">
            {/* Subtle Architectural Grid Background */}
            <div
              className="pointer-events-none absolute inset-0 rounded-3xl opacity-[0.04]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #004aad 1px, transparent 1px), linear-gradient(to bottom, #004aad 1px, transparent 1px)",
                backgroundSize: "36px 36px",
              }}
            />

            <div className="relative z-10 flex flex-col items-center">
              {/* ============================================================
                  LEVEL 1: EXECUTIVE BOARD & STATUTORY PROVIDER (T1)
                 ============================================================ */}
              <div className="w-full max-w-2xl">
                {(() => {
                  const node = ORG_NODES.director;
                  const isSelected = selectedNodeId === node.id;
                  const NodeIcon = node.Icon;
                  return (
                    <motion.button
                      type="button"
                      onClick={() => setSelectedNodeId(node.id)}
                      whileHover={{ y: -2 }}
                      className={`w-full text-left relative rounded-3xl bg-white p-6 sm:p-7 border-2 transition-all duration-200 cursor-pointer shadow-md hover:shadow-xl ${
                        isSelected
                          ? "border-[#004aad] ring-4 ring-blue-500/15"
                          : "border-slate-200/90 hover:border-blue-400"
                      }`}
                    >
                      <div className={`absolute top-0 inset-x-0 h-1.5 rounded-t-3xl bg-gradient-to-r ${node.accentGradient}`} />
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-start sm:items-center gap-4">
                          <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-[#004aad] to-blue-700 text-white flex flex-col items-center justify-center shrink-0 shadow-lg shadow-blue-600/25">
                            <NodeIcon className="h-5 w-5 mb-0.5" />
                            <span className="text-[10px] font-extrabold tracking-widest">{node.code}</span>
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 border border-blue-200 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#004aad]">
                                Tier 1 &middot; Supreme Governance Authority
                              </span>
                              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                                Reg. SC736903
                              </span>
                            </div>
                            <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-extrabold text-navy-950 tracking-tight">
                              {node.role}
                            </h3>
                            <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                              {node.summary}
                            </p>
                          </div>
                        </div>
                        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100">
                          <span className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-800">
                            <Shield className="h-3.5 w-3.5 text-[#004aad]" />
                            Executive Board
                          </span>
                          <span className="text-[11px] font-bold text-[#004aad]">
                            Click to inspect &rarr;
                          </span>
                        </div>
                      </div>
                    </motion.button>
                  );
                })()}
              </div>

              {/* ============================================================
                  CONNECTOR: T1 -> T2 (DIRECT STATUTORY ACCOUNTABILITY)
                 ============================================================ */}
              <div className="relative flex flex-col items-center py-2">
                <div className="w-1 h-8 sm:h-10 bg-gradient-to-b from-[#004aad] to-blue-600 rounded-full" />
                <div className="my-1 inline-flex items-center gap-1.5 rounded-full bg-white border border-blue-200 px-3 py-1 text-[11px] font-bold text-[#004aad] shadow-xs">
                  <ArrowDownUp className="h-3 w-3 text-[#004aad]" />
                  Direct Statutory Delegation &amp; Board Reporting
                </div>
                <div className="w-1 h-8 sm:h-10 bg-gradient-to-b from-blue-600 to-[#004aad] rounded-full" />
                <div className="h-3.5 w-3.5 rounded-full bg-[#004aad] ring-4 ring-blue-500/25 -mt-1" />
              </div>

              {/* ============================================================
                  LEVEL 2: REGISTERED MANAGER (T2 CENTRAL COMMAND HUB)
                 ============================================================ */}
              <div className="w-full max-w-2xl">
                {(() => {
                  const node = ORG_NODES.registeredManager;
                  const isSelected = selectedNodeId === node.id;
                  const NodeIcon = node.Icon;
                  return (
                    <motion.button
                      type="button"
                      onClick={() => setSelectedNodeId(node.id)}
                      whileHover={{ y: -2 }}
                      className={`w-full text-left relative rounded-3xl bg-white p-6 sm:p-7 border-2 transition-all duration-200 cursor-pointer shadow-md hover:shadow-xl ${
                        isSelected
                          ? "border-[#004aad] ring-4 ring-blue-500/15"
                          : "border-slate-200/90 hover:border-blue-400"
                      }`}
                    >
                      <div className={`absolute top-0 inset-x-0 h-1.5 rounded-t-3xl bg-gradient-to-r ${node.accentGradient}`} />
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-start sm:items-center gap-4">
                          <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex flex-col items-center justify-center shrink-0 shadow-lg shadow-blue-600/25">
                            <NodeIcon className="h-5 w-5 mb-0.5" />
                            <span className="text-[10px] font-extrabold tracking-widest">{node.code}</span>
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 border border-blue-200 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#004aad]">
                                Tier 2 &middot; Registered Operational Command
                              </span>
                              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                                CS2025000100
                              </span>
                            </div>
                            <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-extrabold text-navy-950 tracking-tight">
                              {node.role}
                            </h3>
                            <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                              {node.summary}
                            </p>
                          </div>
                        </div>
                        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100">
                          <span className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-800">
                            <Activity className="h-3.5 w-3.5 text-[#e61937]" />
                            Central Command
                          </span>
                          <span className="text-[11px] font-bold text-[#004aad]">
                            3 Direct Pillars &darr;
                          </span>
                        </div>
                      </div>
                    </motion.button>
                  );
                })()}
              </div>

              {/* ============================================================
                  THREE-WAY HORIZONTAL BRANCHING BUS (T2 -> 3 ENTERPRISE PILLARS)
                 ============================================================ */}
              <div className="w-full flex flex-col items-center">
                {/* Center Stem down from Registered Manager */}
                <div className="w-1 h-8 sm:h-10 bg-gradient-to-b from-[#004aad] to-slate-400" />

                {/* Horizontal Distribution Bus (Desktop 3-Pillar Split) */}
                <div className="hidden lg:grid lg:grid-cols-3 w-full relative">
                  {/* Horizontal Bar spanning from center of Col 1 (16.67%) to center of Col 3 (83.33%) */}
                  <div className="absolute top-0 left-[16.67%] right-[16.67%] h-1 bg-gradient-to-r from-[#f59e0b] via-[#004aad] to-emerald-500 rounded-full" />

                  {/* Left Drop Stem (Quality Pillar) */}
                  <div className="flex flex-col items-center">
                    <div className="h-3.5 w-3.5 rounded-full bg-[#f59e0b] ring-4 ring-amber-500/20 -mt-1.5" />
                    <div className="w-1 h-8 bg-gradient-to-b from-[#f59e0b] to-amber-500" />
                  </div>

                  {/* Center Drop Stem (Operations Pillar) */}
                  <div className="flex flex-col items-center">
                    <div className="h-3.5 w-3.5 rounded-full bg-[#004aad] ring-4 ring-blue-500/20 -mt-1.5" />
                    <div className="w-1 h-8 bg-gradient-to-b from-[#004aad] to-blue-600" />
                  </div>

                  {/* Right Drop Stem (Compliance Pillar) */}
                  <div className="flex flex-col items-center">
                    <div className="h-3.5 w-3.5 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20 -mt-1.5" />
                    <div className="w-1 h-8 bg-gradient-to-b from-emerald-500 to-teal-600" />
                  </div>
                </div>
              </div>

              {/* ============================================================
                  LEVEL 3 & 4: THREE SPECIALIST GOVERNANCE & OPERATIONAL PILLARS
                 ============================================================ */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 w-full items-stretch">
                {/* ----------------------------------------------------------
                    PILLAR A (LEFT): CLINICAL QUALITY & WORKFORCE TRAINING
                   ---------------------------------------------------------- */}
                <div className="flex flex-col items-center rounded-3xl bg-white/70 border border-slate-200/80 p-4 sm:p-5 shadow-xs">
                  <div className="w-full flex items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-200/80">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-600">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#f59e0b]" />
                      Pillar I &middot; Quality &amp; Training
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500">Clinical Audit</span>
                  </div>

                  {/* Node: Quality Assurance Manager (T3) */}
                  {(() => {
                    const node = ORG_NODES.qaManager;
                    const isSelected = selectedNodeId === node.id;
                    const NodeIcon = node.Icon;
                    return (
                      <motion.button
                        type="button"
                        onClick={() => setSelectedNodeId(node.id)}
                        whileHover={{ y: -2 }}
                        className={`w-full text-left relative rounded-2xl bg-white p-5 border-2 transition-all cursor-pointer shadow-sm hover:shadow-md ${
                          isSelected
                            ? "border-[#f59e0b] ring-4 ring-amber-500/15"
                            : "border-slate-200/90 hover:border-amber-400"
                        }`}
                      >
                        <div className="absolute left-0 inset-y-0 w-1.5 rounded-l-2xl bg-gradient-to-b from-[#f59e0b] to-amber-600" />
                        <div className="flex items-start gap-3.5 pl-1">
                          <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-[#f59e0b] to-amber-600 text-white flex flex-col items-center justify-center shrink-0 shadow-sm">
                            <NodeIcon className="h-4 w-4" />
                            <span className="text-[9px] font-extrabold">{node.code}</span>
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-600">
                              {node.tierLabel}
                            </div>
                            <h4 className="font-display text-base sm:text-lg font-extrabold text-navy-950 mt-0.5">
                              {node.role}
                            </h4>
                            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                              {node.summary}
                            </p>
                          </div>
                        </div>
                      </motion.button>
                    );
                  })()}

                  {/* Vertical Connector inside Pillar I: T3 -> TL */}
                  <div className="flex flex-col items-center py-2">
                    <div className="w-0.5 h-6 bg-gradient-to-b from-[#f59e0b] to-[#e61937]" />
                    <span className="rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-[10px] font-bold text-slate-600">
                      Directs Competency Standards
                    </span>
                    <div className="w-0.5 h-6 bg-gradient-to-b from-[#f59e0b] to-[#e61937]" />
                  </div>

                  {/* Node: Training & Quality Lead (TL) */}
                  {(() => {
                    const node = ORG_NODES.trainingLead;
                    const isSelected = selectedNodeId === node.id;
                    const NodeIcon = node.Icon;
                    return (
                      <motion.button
                        type="button"
                        onClick={() => setSelectedNodeId(node.id)}
                        whileHover={{ y: -2 }}
                        className={`w-full text-left relative rounded-2xl bg-white p-5 border-2 transition-all cursor-pointer shadow-sm hover:shadow-md ${
                          isSelected
                            ? "border-[#e61937] ring-4 ring-rose-500/15"
                            : "border-slate-200/90 hover:border-rose-400"
                        }`}
                      >
                        <div className="absolute left-0 inset-y-0 w-1.5 rounded-l-2xl bg-gradient-to-b from-[#e61937] to-rose-600" />
                        <div className="flex items-start gap-3.5 pl-1">
                          <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-[#e61937] to-rose-600 text-white flex flex-col items-center justify-center shrink-0 shadow-sm">
                            <NodeIcon className="h-4 w-4" />
                            <span className="text-[9px] font-extrabold">{node.code}</span>
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#e61937]">
                              {node.tierLabel}
                            </div>
                            <h4 className="font-display text-base sm:text-lg font-extrabold text-navy-950 mt-0.5">
                              {node.role}
                            </h4>
                            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                              {node.summary}
                            </p>
                          </div>
                        </div>
                      </motion.button>
                    );
                  })()}
                </div>

                {/* ----------------------------------------------------------
                    PILLAR B (CENTER): OPERATIONS & REGIONAL COORDINATION
                   ---------------------------------------------------------- */}
                <div className="flex flex-col items-center rounded-3xl bg-white/70 border border-slate-200/80 p-4 sm:p-5 shadow-xs">
                  <div className="w-full flex items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-200/80">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#004aad]">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#004aad]" />
                      Pillar II &middot; Care Operations
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500">Service Command</span>
                  </div>

                  {/* Node: Deputy Manager (T4) */}
                  {(() => {
                    const node = ORG_NODES.deputyManager;
                    const isSelected = selectedNodeId === node.id;
                    const NodeIcon = node.Icon;
                    return (
                      <motion.button
                        type="button"
                        onClick={() => setSelectedNodeId(node.id)}
                        whileHover={{ y: -2 }}
                        className={`w-full text-left relative rounded-2xl bg-white p-5 border-2 transition-all cursor-pointer shadow-sm hover:shadow-md ${
                          isSelected
                            ? "border-[#004aad] ring-4 ring-blue-500/15"
                            : "border-slate-200/90 hover:border-blue-400"
                        }`}
                      >
                        <div className="absolute left-0 inset-y-0 w-1.5 rounded-l-2xl bg-gradient-to-b from-[#004aad] to-blue-600" />
                        <div className="flex items-start gap-3.5 pl-1">
                          <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-[#004aad] to-blue-600 text-white flex flex-col items-center justify-center shrink-0 shadow-sm">
                            <NodeIcon className="h-4 w-4" />
                            <span className="text-[9px] font-extrabold">{node.code}</span>
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#004aad]">
                              {node.tierLabel}
                            </div>
                            <h4 className="font-display text-base sm:text-lg font-extrabold text-navy-950 mt-0.5">
                              {node.role}
                            </h4>
                            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                              {node.summary}
                            </p>
                          </div>
                        </div>
                      </motion.button>
                    );
                  })()}

                  {/* Vertical Connector inside Pillar II: T4 -> T5 */}
                  <div className="flex flex-col items-center py-2">
                    <div className="w-0.5 h-6 bg-gradient-to-b from-[#004aad] to-sky-500" />
                    <span className="rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-[10px] font-bold text-slate-600">
                      Supervises Regional Desks
                    </span>
                    <div className="w-0.5 h-6 bg-gradient-to-b from-[#004aad] to-sky-500" />
                  </div>

                  {/* Node: Care Coordinators (T5) */}
                  {(() => {
                    const node = ORG_NODES.careCoordinators;
                    const isSelected = selectedNodeId === node.id;
                    const NodeIcon = node.Icon;
                    return (
                      <motion.button
                        type="button"
                        onClick={() => setSelectedNodeId(node.id)}
                        whileHover={{ y: -2 }}
                        className={`w-full text-left relative rounded-2xl bg-white p-5 border-2 transition-all cursor-pointer shadow-sm hover:shadow-md ${
                          isSelected
                            ? "border-sky-500 ring-4 ring-sky-500/15"
                            : "border-slate-200/90 hover:border-sky-400"
                        }`}
                      >
                        <div className="absolute left-0 inset-y-0 w-1.5 rounded-l-2xl bg-gradient-to-b from-sky-500 to-blue-600" />
                        <div className="flex items-start gap-3.5 pl-1">
                          <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 text-white flex flex-col items-center justify-center shrink-0 shadow-sm">
                            <NodeIcon className="h-4 w-4" />
                            <span className="text-[9px] font-extrabold">{node.code}</span>
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="text-[10px] font-extrabold uppercase tracking-wider text-sky-600">
                              {node.tierLabel}
                            </div>
                            <h4 className="font-display text-base sm:text-lg font-extrabold text-navy-950 mt-0.5">
                              {node.role}
                            </h4>
                            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                              {node.summary}
                            </p>
                          </div>
                        </div>
                      </motion.button>
                    );
                  })()}
                </div>

                {/* ----------------------------------------------------------
                    PILLAR C (RIGHT): STATUTORY COMPLIANCE & WORKFORCE VETTING
                   ---------------------------------------------------------- */}
                <div className="flex flex-col justify-between rounded-3xl bg-white/70 border border-slate-200/80 p-4 sm:p-5 shadow-xs">
                  <div>
                    <div className="w-full flex items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-200/80">
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-600">
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                        Pillar III &middot; Regulatory &amp; Vetting
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500">PVG &amp; SSSC</span>
                    </div>

                    {/* Node: Admin & Compliance Officer (QA) */}
                    {(() => {
                      const node = ORG_NODES.complianceOfficer;
                      const isSelected = selectedNodeId === node.id;
                      const NodeIcon = node.Icon;
                      return (
                        <motion.button
                          type="button"
                          onClick={() => setSelectedNodeId(node.id)}
                          whileHover={{ y: -2 }}
                          className={`w-full text-left relative rounded-2xl bg-white p-5 border-2 transition-all cursor-pointer shadow-sm hover:shadow-md ${
                            isSelected
                              ? "border-emerald-500 ring-4 ring-emerald-500/15"
                              : "border-slate-200/90 hover:border-emerald-400"
                          }`}
                        >
                          <div className="absolute left-0 inset-y-0 w-1.5 rounded-l-2xl bg-gradient-to-b from-emerald-500 to-teal-600" />
                          <div className="flex items-start gap-3.5 pl-1">
                            <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex flex-col items-center justify-center shrink-0 shadow-sm">
                              <NodeIcon className="h-4 w-4" />
                              <span className="text-[9px] font-extrabold">{node.code}</span>
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-600">
                                {node.tierLabel}
                              </div>
                              <h4 className="font-display text-base sm:text-lg font-extrabold text-navy-950 mt-0.5">
                                {node.role}
                              </h4>
                              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                                {node.summary}
                              </p>
                            </div>
                          </div>
                        </motion.button>
                      );
                    })()}
                  </div>

                  {/* Statutory Compliance Gatekeeper Card (Connects Vetting to Frontline Deployment) */}
                  <div className="mt-4 rounded-2xl bg-slate-50 border border-slate-200/90 p-4">
                    <div className="flex items-center gap-2 text-xs font-extrabold text-navy-950">
                      <Lock className="h-4 w-4 text-emerald-600 shrink-0" />
                      Mandatory Pre-Deployment Gate
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                      No care worker enters Tier 6 frontline service without dual sign-off from{" "}
                      <strong className="text-navy-950">Compliance (QA)</strong> and{" "}
                      <strong className="text-navy-950">Training (TL)</strong>:
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] font-bold text-slate-700">
                      <div className="rounded-xl bg-white border border-slate-200/80 px-2.5 py-1.5 flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                        Enhanced PVG
                      </div>
                      <div className="rounded-xl bg-white border border-slate-200/80 px-2.5 py-1.5 flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#004aad] shrink-0" />
                        SSSC Register
                      </div>
                      <div className="rounded-xl bg-white border border-slate-200/80 px-2.5 py-1.5 flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#f59e0b] shrink-0" />
                        2+ Clinical Refs
                      </div>
                      <div className="rounded-xl bg-white border border-slate-200/80 px-2.5 py-1.5 flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#e61937] shrink-0" />
                        Shadow Pass
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ============================================================
                  CONVERGING BUS (3 PILLARS -> TIER 6 FRONTLINE WORKFORCE)
                 ============================================================ */}
              <div className="w-full flex flex-col items-center">
                <div className="hidden lg:grid lg:grid-cols-3 w-full relative">
                  {/* Left Stem down from Pillar I */}
                  <div className="flex flex-col items-center">
                    <div className="w-1 h-8 bg-gradient-to-b from-[#e61937] to-[#f59e0b]" />
                    <div className="h-3 w-3 rounded-full bg-[#f59e0b] -mb-1.5" />
                  </div>
                  {/* Center Stem down from Pillar II */}
                  <div className="flex flex-col items-center">
                    <div className="w-1 h-8 bg-gradient-to-b from-sky-500 to-[#004aad]" />
                    <div className="h-3 w-3 rounded-full bg-[#004aad] -mb-1.5" />
                  </div>
                  {/* Right Stem down from Pillar III */}
                  <div className="flex flex-col items-center">
                    <div className="w-1 h-8 bg-gradient-to-b from-emerald-500 to-teal-600" />
                    <div className="h-3 w-3 rounded-full bg-emerald-500 -mb-1.5" />
                  </div>
                  {/* Converging Horizontal Bus Line */}
                  <div className="absolute bottom-0 left-[16.67%] right-[16.67%] h-1 bg-gradient-to-r from-[#f59e0b] via-[#004aad] to-emerald-500 rounded-full" />
                </div>

                {/* Single Trunk into Tier 6 */}
                <div className="w-1 h-8 bg-gradient-to-b from-[#004aad] to-[#e61937]" />
                <div className="h-3.5 w-3.5 rounded-full bg-[#e61937] ring-4 ring-rose-500/20 -mt-1 mb-1" />
              </div>

              {/* ============================================================
                  LEVEL 5 (T6): FRONTLINE CARE DELIVERY FOUNDATION
                 ============================================================ */}
              <div className="w-full">
                {(() => {
                  const node = ORG_NODES.careWorkers;
                  const isSelected = selectedNodeId === node.id;
                  const NodeIcon = node.Icon;
                  return (
                    <motion.button
                      type="button"
                      onClick={() => setSelectedNodeId(node.id)}
                      whileHover={{ y: -2 }}
                      className={`w-full text-left relative rounded-3xl bg-white p-6 sm:p-8 border-2 transition-all cursor-pointer shadow-md hover:shadow-xl ${
                        isSelected
                          ? "border-[#004aad] ring-4 ring-blue-500/15"
                          : "border-slate-200/90 hover:border-blue-400"
                      }`}
                    >
                      <div className={`absolute top-0 inset-x-0 h-1.5 rounded-t-3xl bg-gradient-to-r ${node.accentGradient}`} />
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div className="flex items-start sm:items-center gap-4">
                          <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-[#004aad] via-blue-600 to-[#e61937] text-white flex flex-col items-center justify-center shrink-0 shadow-lg">
                            <NodeIcon className="h-5 w-5 mb-0.5" />
                            <span className="text-[10px] font-extrabold tracking-widest">{node.code}</span>
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 border border-blue-200 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#004aad]">
                                Tier 6 &middot; Frontline Care Workforce Foundation
                              </span>
                              <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 border border-rose-200 px-2.5 py-0.5 text-[11px] font-bold text-[#e61937]">
                                SSSC &amp; PVG Verified
                              </span>
                            </div>
                            <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-extrabold text-navy-950 tracking-tight">
                              {node.role}
                            </h3>
                            <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
                              {node.summary}
                            </p>
                          </div>
                        </div>

                        {/* Regional Care Delivery Pods */}
                        <div className="grid sm:grid-cols-3 gap-2.5 lg:w-[460px] shrink-0">
                          <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3">
                            <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#004aad]">
                              Pod A &middot; Domiciliary
                            </div>
                            <div className="text-xs font-bold text-navy-950 mt-0.5">
                              Personal &amp; Daily Care
                            </div>
                            <div className="text-[11px] text-slate-500 mt-0.5">
                              Renfrewshire &amp; Beith
                            </div>
                          </div>
                          <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3">
                            <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#e61937]">
                              Pod B &middot; Specialist
                            </div>
                            <div className="text-xs font-bold text-navy-950 mt-0.5">
                              Complex &amp; Live-In Care
                            </div>
                            <div className="text-[11px] text-slate-500 mt-0.5">
                              Ayrshire &amp; Glasgow
                            </div>
                          </div>
                          <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3">
                            <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#f59e0b]">
                              Pod C &middot; Cognitive
                            </div>
                            <div className="text-xs font-bold text-navy-950 mt-0.5">
                              Dementia &amp; Respite
                            </div>
                            <div className="text-[11px] text-slate-500 mt-0.5">
                              24/7 Rapid Response
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.button>
                  );
                })()}
              </div>

              {/* ============================================================
                  INTERACTIVE GOVERNANCE & AUTHORITY INSPECTOR PANEL
                 ============================================================ */}
              <div className="mt-8 w-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeNode.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-3xl bg-white border-2 border-slate-200/90 p-6 sm:p-8 shadow-lg"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-200/80">
                      <div className="flex items-start sm:items-center gap-4">
                        <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${activeNode.accentGradient} text-white flex flex-col items-center justify-center shrink-0 shadow-md`}>
                          <activeNode.Icon className="h-5 w-5 mb-0.5" />
                          <span className="text-[10px] font-extrabold tracking-widest">{activeNode.code}</span>
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-extrabold uppercase tracking-wider text-[#004aad]">
                              Active Role Inspector &middot; {activeNode.tierLabel}
                            </span>
                          </div>
                          <h3 className="font-display text-2xl font-extrabold text-navy-950 mt-0.5">
                            {activeNode.role}
                          </h3>
                          <p className="text-sm text-slate-600 mt-1 max-w-3xl">
                            {activeNode.summary}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0 text-xs">
                        <div className="rounded-xl bg-slate-100 border border-slate-200/80 px-3.5 py-2">
                          <span className="font-semibold text-slate-500">Reports To: </span>
                          <span className="font-extrabold text-navy-950">{activeNode.reportsTo}</span>
                        </div>
                        <div className="rounded-xl bg-slate-100 border border-slate-200/80 px-3.5 py-2">
                          <span className="font-semibold text-slate-500">Direct Command / Scope: </span>
                          <span className="font-extrabold text-navy-950">{activeNode.oversees}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                          Key Statutory &amp; Operational Accountabilities
                        </span>
                        <span className="text-xs font-semibold text-slate-500">
                          Select any node above to inspect its command chain
                        </span>
                      </div>
                      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        {activeNode.accountabilities.map((acc, idx) => (
                          <div
                            key={idx}
                            className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 flex items-start gap-2.5"
                          >
                            <CheckCircle2 className="h-4 w-4 text-[#004aad] shrink-0 mt-0.5" />
                            <span className="text-xs font-bold text-slate-800 leading-snug">
                              {acc}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-slate-50/60 py-20 sm:py-24">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-14">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-4 py-1 text-xs font-bold text-[#004aad] mb-3">
              Established Heritage
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
              Our <span className="bg-gradient-to-r from-[#004aad] via-[#e61937] to-[#f59e0b] bg-clip-text text-transparent">Journey</span>
            </h2>
            <p className="mt-4 text-slate-600 text-lg max-w-2xl mx-auto font-normal">
              Built on a clear mission to elevate standard home care into compassionate, professional service.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {timeline.map((item, i) => {
              const markerBg = i === 0 
                ? "bg-gradient-to-br from-[#004aad] to-blue-600 shadow-blue-500/25" 
                : i === 1 
                  ? "bg-gradient-to-br from-[#e61937] to-rose-600 shadow-rose-500/25" 
                  : "bg-gradient-to-br from-[#f59e0b] to-amber-600 shadow-amber-500/25";

              return (
                <ScrollReveal key={i} delay={i * 0.1}>
                  <div className="relative bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.05)] hover:shadow-md transition-all flex flex-col gap-5 h-full">
                    <div className="flex items-center justify-between gap-4">
                      <div className={`h-14 w-14 rounded-2xl ${markerBg} text-white flex items-center justify-center font-display font-bold text-xl shrink-0 shadow-md`}>
                        {i + 1}
                      </div>
                      <div className="inline-block rounded-full bg-slate-100 px-3.5 py-1 text-xs font-bold text-slate-700">
                        {item.year}
                      </div>
                    </div>
                    <p className="text-slate-700 text-base leading-relaxed font-normal">
                      {item.desc}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
