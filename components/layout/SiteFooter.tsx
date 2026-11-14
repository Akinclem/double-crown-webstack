import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Facebook, Linkedin, Instagram, ArrowRight, LayoutDashboard } from "lucide-react";
import { SITE, NAV_LINKS, SERVICES } from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer className="bg-navy-950 text-white">
      {/* CTA banner — Cupertino Ceramic & 3D Clay */}
      <div className="relative bg-gradient-to-b from-slate-50 via-white to-slate-100/80 text-slate-900 overflow-hidden border-t border-slate-200/80">
        <div className="absolute inset-0 opacity-[0.02] dot-grid dot-grid-lg" aria-hidden="true" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[250px] bg-gradient-to-r from-blue-500/10 via-rose-500/8 to-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative mx-auto max-w-site px-4 sm:px-6 lg:px-8 py-16 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-4 py-1.5 text-xs sm:text-sm font-bold text-[#004aad] mb-4 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#004aad]" />
            <span className="h-2 w-2 rounded-full bg-[#e61937]" />
            <span className="h-2 w-2 rounded-full bg-[#f59e0b]" />
            <span>Direct Coordinator Assessment</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900">
            Ready to <span className="text-[#004aad]">Arrange</span> <span className="text-[#e61937]">Care</span> <span className="text-[#b45309] italic">Today?</span>
          </h2>
          <p className="mt-3 text-slate-600 max-w-xl mx-auto text-base sm:text-lg font-medium">
            Speak with our friendly Scottish coordinators today for a free, no-obligation care assessment.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/free-assessment"
              className="clay-btn-blue pressable-lift inline-flex items-center justify-center gap-2 px-8 py-3.5 font-bold text-white shadow-xl hover:shadow-2xl w-full sm:w-auto"
            >
              Book a Free Assessment
              <ArrowRight className="h-5 w-5" />
            </Link>
            <a
              href={`tel:${SITE.phone.replace(/\s/g, "")}`}
              className="clay-btn pressable-lift inline-flex items-center justify-center gap-2 px-7 py-3.5 font-bold text-slate-800 border border-slate-200 shadow-sm w-full sm:w-auto"
            >
              <Phone className="h-4 w-4 text-[#004aad]" />
              {SITE.phoneDisplay.split(" / ")[0]}
            </a>
          </div>
        </div>
      </div>

      {/* Double Crown Rainbow Accent Bar */}
      <div className="rainbow-bar h-[3px]" />

      {/* Main footer */}
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About — Transparent high-contrast logo on dark footer */}
          <div>
            <Link href="/" className="inline-flex items-center mb-5 group">
              <Image
                src="/care_logo_dark.png"
                alt="Double Crown Healthcare Limited"
                width={250}
                height={108}
                sizes="200px"
                className="h-12 sm:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </Link>
            <p className="text-navy-300 text-sm leading-relaxed">
              Compassionate, person-centred home care and housing support delivered with dignity, respect, and dependable support.
              Serving Beith, Renfrewshire, North Ayrshire, and Glasgow.
            </p>
            <div className="mt-5 flex gap-3">
              {[
                { href: SITE.socials.facebook, icon: Facebook, label: "Facebook", hoverBg: "hover:bg-[#1877F2]" },
                { href: SITE.socials.linkedin, icon: Linkedin, label: "LinkedIn", hoverBg: "hover:bg-[#0A66C2]" },
                { href: SITE.socials.instagram, icon: Instagram, label: "Instagram", hoverBg: "hover:bg-gradient-to-br hover:from-[#f09433] hover:via-[#e6683c] hover:to-[#bc1888]" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className={`pressable-lift h-10 w-10 rounded-xl bg-navy-800 flex items-center justify-center text-navy-400 ${social.hoverBg} hover:text-white hover:shadow-lg`}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-lg mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group text-sm text-navy-300 hover:text-white transition-all duration-200 flex items-center gap-2"
                  >
                    <span className="h-1 w-0 bg-CareBusiness-500 rounded-full group-hover:w-3 transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-2 rounded-xl bg-navy-900 hover:bg-CareBusiness-600 border border-navy-700/80 px-3.5 py-2 text-xs font-bold text-sky-300 hover:text-white transition-all duration-200 shadow-xs"
                >
                  <LayoutDashboard className="h-3.5 w-3.5" />
                  <span>Admin Dashboard &amp; Staff Portal</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="font-display font-bold text-lg mb-5">Our Services</h3>
            <ul className="space-y-3">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="group text-sm text-navy-300 hover:text-white transition-all duration-200 flex items-center gap-2"
                  >
                    <span className="h-1 w-0 bg-gold-400 rounded-full group-hover:w-3 transition-all duration-300" />
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display font-bold text-lg mb-5">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-navy-300 group">
                <div className="h-9 w-9 rounded-lg bg-navy-800 group-hover:bg-CareBusiness-600 flex items-center justify-center shrink-0 transition-colors duration-300">
                  <Phone className="h-4 w-4 text-CareBusiness-400 group-hover:text-white transition-colors" />
                </div>
                <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="hover:text-white transition-colors self-center">
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3 text-sm text-navy-300 group">
                <div className="h-9 w-9 rounded-lg bg-navy-800 group-hover:bg-CareBusiness-600 flex items-center justify-center shrink-0 transition-colors duration-300">
                  <Mail className="h-4 w-4 text-CareBusiness-400 group-hover:text-white transition-colors" />
                </div>
                <a href={`mailto:${SITE.email}`} className="hover:text-white transition-colors self-center">
                  {SITE.email}
                </a>
              </li>
              <li className="flex gap-3 text-sm text-navy-300 group">
                <div className="h-9 w-9 rounded-lg bg-navy-800 group-hover:bg-CareBusiness-600 flex items-center justify-center shrink-0 transition-colors duration-300">
                  <MapPin className="h-4 w-4 text-CareBusiness-400 group-hover:text-white transition-colors" />
                </div>
                <span className="self-center">{SITE.address}</span>
              </li>
            </ul>
            <div className="mt-6 p-4 rounded-xl bg-navy-900/50 border border-navy-800">
              <p className="text-xs text-navy-300 font-medium">Office Hours</p>
              <p className="text-sm font-semibold text-white mt-1">{SITE.officeHours}</p>
              <p className="text-xs text-navy-300 mt-2">Double Crown Healthcare Limited</p>
              <p className="text-xs text-navy-300">Registered in Scotland · Co. No. {SITE.companyNumber}</p>
              <p className="text-xs text-navy-300 mt-1 border-t border-navy-800 pt-1">Care Inspectorate Registered</p>
              <p className="text-[11px] text-navy-300">No. {SITE.registrationNumber} ({SITE.serviceType})</p>
              <p className="text-[11px] text-navy-300">Manager: {SITE.registeredManager}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-navy-800/50">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8 py-5 flex flex-col lg:flex-row justify-between items-center gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <p className="text-xs text-navy-300">
              &copy; {new Date().getFullYear()} {SITE.name}. Registered in Scotland. Company No. {SITE.companyNumber}. All rights reserved.
            </p>
            <span className="hidden sm:inline text-navy-700">&bull;</span>
            {/* Builder Signature Stamp — Compact, Prestigious & Zero Vertical Bloat */}
            <div
              title="Engineered & Built by PrimeClovis Management Solutions and Technologies"
              className="inline-flex items-center gap-2 rounded-full bg-navy-900/90 border border-sky-500/25 px-3.5 py-1 text-[11px] text-slate-300 shadow-[0_0_20px_rgba(56,189,248,0.08)]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
              <span className="text-slate-400">Built by</span>
              <span className="font-extrabold tracking-wide bg-gradient-to-r from-sky-300 via-white to-amber-300 bg-clip-text text-transparent">
                PrimeClovis Management Solutions &amp; Technologies
              </span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-5 text-xs text-navy-300">
            <Link href="/admin" className="text-sky-400 hover:text-white font-semibold transition-colors">Admin Portal</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/cookies" className="hover:text-white transition-colors">Cookie Policy</Link>
            <Link href="/accessibility" className="hover:text-white transition-colors">Accessibility</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms &amp; Conditions</Link>
            <Link href="/complaints" className="hover:text-white transition-colors">Complaints</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
