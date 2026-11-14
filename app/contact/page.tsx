import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Double Crown Healthcare. Call us on 0141 378 9667, email contact@dccare.uk, or fill out our contact form. We respond promptly.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Double Crown Healthcare",
    description:
      "Enquire about home care services, careers, or general questions. Call 0141 378 9667 or use our online form.",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
