import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import { AboutPageClient } from "@/app/about/AboutPageClient";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn more about Double Crown Healthcare, our values, our approach to person-centred care, and our commitment to dignity, respect and quality support.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Double Crown Healthcare",
    description:
      "Our values, story and approach to person-centred home care in Glasgow and surrounding areas.",
  },
};

const VALUES = [
  { icon: "Heart", title: "Dignity", desc: "We treat every person with respect, sensitivity and compassion.", gradient: "from-CareBusiness-500 to-gold-400" },
  { icon: "Users", title: "Independence", desc: "We support people to maintain as much choice, control and independence as possible.", gradient: "from-CareBusiness-400 to-CareBusiness-600" },
  { icon: "Eye", title: "Compassion", desc: "We believe care should be kind, attentive and human.", gradient: "from-gold-400 to-gold-500" },
  { icon: "Shield", title: "Integrity", desc: "We aim to communicate honestly, act responsibly and maintain high standards.", gradient: "from-CareBusiness-600 to-CareBusiness-800" },
  { icon: "Clock", title: "Responsiveness", desc: "We understand that needs can change, so we remain flexible and attentive to what each person requires.", gradient: "from-gold-400 to-CareBusiness-500" },
  { icon: "Award", title: "Quality", desc: "We are committed to continuous improvement and to delivering support that is safe, organised and person-centred.", gradient: "from-CareBusiness-500 to-gold-500" },
];

const TIMELINE = [
  { year: "June 2022", desc: "Double Crown Healthcare Limited incorporated in Scotland (Company No. SC736903), established with a clear purpose: to provide person-centred home care that people and families can rely on." },
  { year: "March 2025", desc: "Registered under the Care Inspectorate (Registration No. CS2025000100) to deliver housing support and home care to adults in Renfrewshire, North Ayrshire, and Glasgow." },
  { year: "Continuous growth", desc: "Deploying matched, SSSC-compliant care workers, investing in quality lead personnel, and supporting our clients to retain independence." },
];

const TEAM_STRUCTURE = [
  { role: "Director / Provider", accent: "from-navy-700 to-navy-900", width: "max-w-[320px]" },
  { role: "Registered Manager", accent: "from-CareBusiness-700 to-CareBusiness-800", width: "max-w-[400px]" },
  { role: "Quality Assurance Manager", accent: "from-CareBusiness-500 to-CareBusiness-600", width: "max-w-[460px]" },
  { role: "Deputy Manager", accent: "from-gold-500 to-gold-600", width: "max-w-[500px]" },
  { role: "Care Coordinators", accent: "from-gold-400 to-gold-500", width: "max-w-[550px]" },
  { role: "Care Workers", accent: "from-CareBusiness-400 to-CareBusiness-500", width: "max-w-[720px]" },
];

export default function AboutPage() {
  return (
    <AboutPageClient
      values={VALUES}
      timeline={TIMELINE}
      teamStructure={TEAM_STRUCTURE}
      siteName={SITE.name}
      tagline={SITE.tagline}
    />
  );
}
