import type { Metadata } from "next";
import WhyUsClient from "./WhyUsClient";

export const metadata: Metadata = {
  title: "Why Choose Us",
  description:
    "Find out why families trust Double Crown Healthcare — Care Inspectorate registered, SSSC-compliant staff, transparent pricing, and a genuine commitment to quality home care and housing support in Scotland.",
  alternates: {
    canonical: "/why-us",
  },
  openGraph: {
    title: "Why Choose Double Crown Healthcare",
    description:
      "Care Inspectorate registered, fully trained staff, transparent pricing, and person-centred care planning. Discover the Double Crown Healthcare difference.",
  },
};

export default function WhyUsPage() {
  return <WhyUsClient />;
}
