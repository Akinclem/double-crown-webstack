"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Info } from "lucide-react";
import Link from "next/link";
import PricingSection from "@/components/ui/pricing-tiers";

export default function PricingClient() {
  const pricingData = {
    title: "Transparent & Competitive Pricing",
    subtitle: "We believe in honest, straightforward pricing for high-quality care. Based on UK averages, our rates are highly competitive without compromising on the standard of compassion and expertise.",
    plans: [
      {
        id: 'companionship',
        name: 'Companionship & Domestic',
        price: '£25.00',
        frequency: '/ hour',
        description: 'Ideal for regular visits, social interaction, and household support.',
        features: [
          'Friendly conversations & social visits',
          'Light household tasks & cleaning',
          'Meal preparation',
          'Accompanying to appointments'
        ],
        buttonText: 'Enquire Now',
        buttonLink: '/contact',
        isFeatured: false
      },
      {
        id: 'personal',
        name: 'Personal Care',
        price: '£25.41',
        frequency: '/ hour',
        description: 'Comprehensive daily living support tailored to individual needs.',
        features: [
          'Help with washing, dressing & hygiene',
          'Medication prompting & support',
          'Morning/bedtime routines',
          'Mobility assistance'
        ],
        buttonText: 'Enquire Now',
        buttonLink: '/contact',
        isFeatured: true
      },
      {
        id: 'complex',
        name: 'Complex & Live-in',
        price: 'Custom',
        frequency: 'Assessment',
        description: 'Specialist nursing support or round-the-clock 24/7 designated carers.',
        features: [
          "Dementia & Alzheimer's Care",
          'Post-hospital discharge support',
          'PEG feeding & stoma care',
          '24/7 round-the-clock reassurance'
        ],
        buttonText: 'Request Quote',
        buttonLink: '/contact',
        isFeatured: false
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 pt-20 pb-20">
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
        <PricingSection data={pricingData} />

        {/* Interactive Care Cost & Hours Estimator */}
        <CareCostCalculator />

        {/* Transparent Pricing Standards & Reassurance Photo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 w-full bg-white rounded-3xl shadow-sm border border-slate-200/90 p-8 sm:p-10 relative overflow-hidden"
        >
          <div className="grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5 relative h-[220px] sm:h-[260px] rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
              <Image
                src="/images/pricing-comfort.jpg"
                alt="Independent elderly living in comfort at home"
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover"
              />
            </div>
            <div className="md:col-span-7">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#004aad] flex items-center justify-center shrink-0 shadow-xs">
                  <Info className="h-4 w-4 text-[#004aad]" />
                </div>
                <h3 className="text-xl font-bold text-navy-950 font-display">Transparent Pricing Standards</h3>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-5">
                Our rates are carefully structured to provide fair wages for our dedicated professional carers while maintaining competitive pricing for families across Scotland.
              </p>
              <ul className="grid sm:grid-cols-3 gap-2.5 text-xs font-semibold text-slate-700">
                <li className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#004aad] shrink-0" />
                  <span>Fair &amp; Transparent</span>
                </li>
                <li className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#e61937] shrink-0" />
                  <span>Free Assessment</span>
                </li>
                <li className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#f59e0b] shrink-0" />
                  <span>Zero Surcharges</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function CareCostCalculator() {
  const [careType, setCareType] = useState<"personal" | "companionship" | "complex">("personal");
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(14);

  const hourlyRate = careType === "personal" ? 25.41 : careType === "companionship" ? 25.00 : 32.00;
  const weeklyCost = Math.round(hoursPerWeek * hourlyRate);
  const monthlyCost = Math.round(weeklyCost * 4.33);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mt-20 w-full bg-white rounded-3xl shadow-xl p-8 sm:p-10 border border-slate-200/90 relative overflow-hidden"
    >
      {/* Top Brand Spectrum Lip */}
      <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#004aad] via-[#e61937] to-[#f59e0b]" />

      <div className="text-center max-w-3xl mx-auto mb-8">
        <span className="inline-flex items-center gap-2 bg-blue-50 text-[#004aad] border border-blue-200/80 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-xs">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#004aad]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#e61937]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]" />
          </span>
          Interactive Cost Tool
        </span>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-950 font-display mt-3 mb-2">Care Cost &amp; Hours Estimator</h3>
        <p className="text-slate-600 text-sm leading-relaxed">
          Estimate your weekly care costs based on your required care type and estimated hours.
        </p>
      </div>

      <div className="grid md:grid-cols-12 gap-8 items-center bg-slate-50/80 p-6 sm:p-8 rounded-3xl border border-slate-200/80">
        <div className="md:col-span-7 space-y-6">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
              1. Select Care Type
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => setCareType("personal")}
                className={`py-3 px-2 rounded-2xl text-xs font-bold text-center transition-all pressable-lift ${
                  careType === "personal"
                    ? "bg-[#004aad] text-white shadow-md shadow-[#004aad]/25 border border-[#004aad]"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-[#004aad]/40"
                }`}
              >
                Personal Care
                <span className={`block text-[11px] font-medium mt-0.5 ${careType === "personal" ? "text-blue-100" : "text-slate-500"}`}>£25.41/hr</span>
              </button>
              <button
                type="button"
                onClick={() => setCareType("companionship")}
                className={`py-3 px-2 rounded-2xl text-xs font-bold text-center transition-all pressable-lift ${
                  careType === "companionship"
                    ? "bg-[#004aad] text-white shadow-md shadow-[#004aad]/25 border border-[#004aad]"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-[#004aad]/40"
                }`}
              >
                Companionship
                <span className={`block text-[11px] font-medium mt-0.5 ${careType === "companionship" ? "text-blue-100" : "text-slate-500"}`}>£25.00/hr</span>
              </button>
              <button
                type="button"
                onClick={() => setCareType("complex")}
                className={`py-3 px-2 rounded-2xl text-xs font-bold text-center transition-all pressable-lift ${
                  careType === "complex"
                    ? "bg-[#004aad] text-white shadow-md shadow-[#004aad]/25 border border-[#004aad]"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-[#004aad]/40"
                }`}
              >
                Complex Care
                <span className={`block text-[11px] font-medium mt-0.5 ${careType === "complex" ? "text-blue-100" : "text-slate-500"}`}>£32.00/hr</span>
              </button>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                2. Estimated Hours Per Week
              </label>
              <span className="text-sm font-extrabold text-[#004aad] bg-white px-3 py-1 rounded-full border border-blue-100 shadow-xs">{hoursPerWeek} hrs/week</span>
            </div>
            <input
              type="range"
              min={4}
              max={40}
              step={1}
              value={hoursPerWeek}
              onChange={(e) => setHoursPerWeek(parseInt(e.target.value))}
              className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#004aad]"
            />
            <div className="flex justify-between text-xs font-medium text-slate-500 mt-2">
              <span>4 hrs (Lite)</span>
              <span>14 hrs (Part-time)</span>
              <span>40 hrs (Full-time)</span>
            </div>
          </div>
        </div>

        <div className="md:col-span-5 bg-gradient-to-br from-[#0a192f] via-[#0d2244] to-[#123060] text-white p-7 rounded-2xl shadow-lg border border-white/10 text-center space-y-4 relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#004aad] via-[#e61937] to-[#f59e0b]" />
          <p className="text-xs text-slate-300 uppercase font-bold tracking-wider">Estimated Care Plan Investment</p>
          <div>
            <span className="text-4xl font-black text-white font-display">£{weeklyCost.toLocaleString()}</span>
            <span className="text-slate-300 text-sm font-medium"> / week</span>
          </div>
          <p className="text-xs text-slate-300">
            Est. Monthly: <strong className="text-amber-300 font-bold">£{monthlyCost.toLocaleString()}</strong> · Based on {hoursPerWeek} hrs @ £{hourlyRate.toFixed(2)}/hr
          </p>
          <Link
            href={`/free-assessment?careType=${careType}&hours=${hoursPerWeek}`}
            className="block w-full bg-gradient-to-r from-[#004aad] to-[#0066ee] hover:from-[#003882] hover:to-[#0052cc] text-white font-bold py-3.5 px-4 rounded-xl shadow-md transition-all text-sm pressable-lift btn-shimmer"
          >
            Book Free Assessment For This Plan →
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
