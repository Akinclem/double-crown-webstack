import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { HomePageClient } from "@/components/home/HomePageClient";

export const metadata: Metadata = {
  title: "Double Crown Healthcare Limited — Premier Home Care & Housing Support in Scotland",
  description:
    "Double Crown Healthcare Limited provides compassionate, Care Inspectorate registered home care, live-in care, and housing support across Beith, Renfrewshire, North Ayrshire, and Greater Glasgow.",
  alternates: {
    canonical: "https://dccare.uk/",
  },
};

export const revalidate = 60;

type TestimonialItem = {
  quote: string;
  name: string;
  relation: string;
  rating: number;
};

let cachedTestimonials: { data: TestimonialItem[]; expiresAt: number } | null = null;

async function getHomeTestimonials(): Promise<TestimonialItem[]> {
  if (cachedTestimonials && Date.now() < cachedTestimonials.expiresAt) {
    return cachedTestimonials.data;
  }

  try {
    const dbReviews = await Promise.race([
      prisma.review.findMany({
        where: { approved: true },
        orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
        take: 12,
      }),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("home-reviews-timeout")), 1200)
      ),
    ]);

    const mapped =
      dbReviews.length > 0
        ? dbReviews.map((r) => ({
            quote: r.content,
            name: r.reviewerName,
            relation: r.relationship,
            rating: r.rating,
          }))
        : [];

    cachedTestimonials = { data: mapped, expiresAt: Date.now() + 60_000 };
    return mapped;
  } catch {
    cachedTestimonials = { data: [], expiresAt: Date.now() + 30_000 };
    return [];
  }
}

export default async function HomePage() {
  const testimonials = await getHomeTestimonials();
  return <HomePageClient testimonials={testimonials} />;
}
