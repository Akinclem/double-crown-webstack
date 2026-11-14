"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, Shield, Loader2 } from "lucide-react";
import { SITE } from "@/lib/constants";
import { HoneypotField } from "@/components/ui/HoneypotField";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const ENQUIRY_TYPES = [
  "Care for myself",
  "Care for a family member",
  "Career enquiry",
  "General enquiry",
];

export default function ContactClient() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const form = e.currentTarget;
    const data = {
      firstName: (form.elements.namedItem("firstName") as HTMLInputElement).value,
      lastName: (form.elements.namedItem("lastName") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      type: (form.elements.namedItem("type") as HTMLSelectElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        const result = await res.json();
        setError(result.error || "Failed to send message.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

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
            <Shield className="h-4 w-4 text-[#f59e0b]" />
            Direct Enquiries &middot; Free Care Assessment &middot; Scotland
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl font-extrabold text-navy-950 tracking-tight"
          >
            Contact Double Crown Healthcare
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto font-medium leading-relaxed"
          >
            Whether you need care for yourself, a family member, or wish to join our care team — our coordinators are ready to support you.
          </motion.p>
        </div>
      </section>

      <section id="assessment-form" className="bg-slate-50/60 py-16 sm:py-24 border-b border-slate-100">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-8 lg:gap-10">
            {/* Form */}
            <ScrollReveal direction="left" className="lg:col-span-3">
              <div className="relative bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-[0_12px_40px_-15px_rgba(0,0,0,0.06)] overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#004aad] to-blue-500" />

                <div className="mb-8">
                  <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-100 px-3 py-1 text-xs font-bold text-[#004aad] mb-3">
                    Fast Response
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-950 tracking-tight">
                    Send Us a Message
                  </h2>
                  <p className="text-slate-600 text-sm mt-1">
                    Fill out the form below and our care team will contact you within 24 hours.
                  </p>
                </div>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="rounded-2xl bg-emerald-50 border border-emerald-200 p-8 text-center"
                  >
                    <div className="mx-auto h-16 w-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4 shadow-inner">
                      <Send className="h-8 w-8" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-navy-950">
                      Message Received!
                    </h3>
                    <p className="mt-2 text-slate-600 text-base">
                      Thank you for contacting Double Crown Healthcare. A care coordinator will be in touch with you shortly.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {error && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700 font-medium"
                      >
                        {error}
                      </motion.div>
                    )}
                    <HoneypotField />
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-bold text-navy-950 mb-1.5">
                          First Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="firstName"
                          name="firstName"
                          type="text"
                          required
                          className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-navy-950 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#004aad]/20 focus:border-[#004aad] transition text-sm"
                          placeholder="Jane"
                        />
                      </div>
                      <div>
                        <label htmlFor="lastName" className="block text-sm font-bold text-navy-950 mb-1.5">
                          Last Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="lastName"
                          name="lastName"
                          type="text"
                          required
                          className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-navy-950 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#004aad]/20 focus:border-[#004aad] transition text-sm"
                          placeholder="Smith"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="email" className="block text-sm font-bold text-navy-950 mb-1.5">
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-navy-950 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#004aad]/20 focus:border-[#004aad] transition text-sm"
                          placeholder="jane@example.com"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm font-bold text-navy-950 mb-1.5">
                          Contact Phone Number
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-navy-950 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#004aad]/20 focus:border-[#004aad] transition text-sm"
                          placeholder="07xxx xxxxxx"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="type" className="block text-sm font-bold text-navy-950 mb-1.5">
                        Enquiry Type
                      </label>
                      <select
                        id="type"
                        name="type"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-navy-950 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#004aad]/20 focus:border-[#004aad] transition text-sm"
                      >
                        {ENQUIRY_TYPES.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-bold text-navy-950 mb-1.5">
                        Your Message <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={4}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-navy-950 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#004aad]/20 focus:border-[#004aad] transition text-sm resize-y"
                        placeholder="Tell us about your care needs or questions..."
                      />
                    </div>

                    <motion.button
                      type="submit"
                      disabled={submitting}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      className="w-full sm:w-auto clay-btn-primary pressable-lift inline-flex items-center justify-center gap-2 px-8 py-3.5 font-bold text-white shadow-lg disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                    >
                      {submitting ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4" />
                      )}
                      {submitting ? "Sending..." : "Send Message"}
                    </motion.button>
                  </form>
                )}
              </div>
            </ScrollReveal>

            {/* Contact info sidebar */}
            <ScrollReveal direction="right" className="lg:col-span-2 space-y-6">
              {/* General Contact */}
              <div className="relative bg-white rounded-3xl p-7 sm:p-8 border border-slate-200/80 shadow-[0_10px_35px_-12px_rgba(0,0,0,0.06)] overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#e61937] via-rose-500 to-[#f59e0b]" />

                <h3 className="font-display text-xl font-bold text-navy-950 mb-6 tracking-tight">
                  Get in Touch
                </h3>

                <ul className="space-y-5">
                  {[
                    { icon: Phone, label: "Phone", content: SITE.phoneDisplay, href: `tel:${SITE.phone.replace(/\s/g, "")}`, color: "text-[#004aad] bg-blue-50" },
                    { icon: Mail, label: "Email", content: SITE.email, href: `mailto:${SITE.email}`, color: "text-[#e61937] bg-rose-50" },
                    { icon: MapPin, label: "Office Address", content: SITE.address, color: "text-[#b45309] bg-amber-50" },
                  ].map((item) => (
                    <li key={item.label} className="flex gap-3.5 group items-start">
                      <div className={`h-10 w-10 rounded-xl ${item.color} flex items-center justify-center shrink-0 shadow-inner mt-0.5`}>
                        <item.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{item.label}</p>
                        {item.href ? (
                          <a href={item.href} className="text-sm font-semibold text-navy-950 hover:text-[#004aad] transition-colors leading-snug">
                            {item.content}
                          </a>
                        ) : (
                          <p className="text-sm font-semibold text-navy-950 leading-snug">{item.content}</p>
                        )}
                      </div>
                    </li>
                  ))}

                  <li className="flex gap-3.5 group items-start">
                    <div className="h-10 w-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 shadow-inner mt-0.5">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Office &amp; On-Call Hours</p>
                      <p className="text-sm font-semibold text-navy-950">Mon &ndash; Fri: 09:00am &ndash; 5:00pm</p>
                      <p className="text-xs font-medium text-[#004aad] mt-1">24/7 On-call response for active clients</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Urgent Care Card */}
              <div className="relative bg-white rounded-3xl p-7 sm:p-8 border border-rose-200 shadow-[0_10px_35px_-12px_rgba(230,25,55,0.08)] overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#e61937] to-rose-600" />
                
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="h-8 w-8 rounded-lg bg-rose-50 text-[#e61937] flex items-center justify-center shrink-0">
                    <Shield className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-navy-950">Need Urgent Support?</h3>
                </div>

                <p className="text-xs text-slate-600 mb-5 leading-relaxed font-normal">
                  If you need urgent same-day care, hospital discharge assistance, or have an emergency, please call our direct helpline immediately.
                </p>

                <a
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#e61937] to-rose-600 px-5 py-3 font-bold text-white hover:from-rose-700 hover:to-rose-600 transition-all text-sm shadow-md"
                >
                  <Phone className="h-4 w-4" />
                  Call Directly: {SITE.phone}
                </a>
              </div>

              {/* Coordination Team Photo Card */}
              <div className="relative bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm">
                <div className="relative h-44 w-full">
                  <Image
                    src="/images/contact-team.jpg"
                    alt="Double Crown Healthcare coordination desk"
                    fill
                    sizes="(max-width: 1024px) 100vw, 400px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent flex items-end p-4">
                    <p className="text-xs font-semibold text-white">
                      Friendly Care Coordinators based in Beith, Renfrewshire
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}

