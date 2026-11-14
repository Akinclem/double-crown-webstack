import type { Metadata } from "next";
import { getPublicJobListings } from "@/lib/job-listings";
import CareersClient from "./CareersClient";

export const metadata: Metadata = {
  title: "Careers — Join Our Care Team",
  description:
    "Join Double Crown Healthcare as a home care worker, senior carer, or care coordinator. Competitive pay, paid training, flexible hours, and genuine career progression across Scotland.",
  alternates: {
    canonical: "/careers",
  },
  openGraph: {
    title: "Careers at Double Crown Healthcare",
    description:
      "We're hiring compassionate carers across Scotland. Competitive pay, full training, and a supportive team culture.",
  },
};

export const revalidate = 60;

export default async function CareersPage() {
  const jobs = await getPublicJobListings();
  return <CareersClient initialJobs={jobs} />;
}
