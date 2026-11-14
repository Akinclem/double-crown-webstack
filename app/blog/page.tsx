import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { SEED_POSTS } from "@/lib/blog-seed";
import BlogPageClient, { type BlogPostItem } from "./BlogPageClient";

export const metadata: Metadata = {
    title: "Blog — Care Advice, News & Guides",
    description:
        "Helpful articles, care advice, and industry news from Double Crown Healthcare. Guidance for families navigating home care, dementia support, and carer wellbeing.",
    alternates: {
        canonical: "/blog",
    },
    openGraph: {
        title: "Blog | Double Crown Healthcare",
        description:
            "Care advice, family support guides, and industry news from Scotland's trusted home care provider.",
    },
};

export const revalidate = 60;

function getFallbackPosts(): BlogPostItem[] {
    return SEED_POSTS.map((p, idx) => ({
        id: `seed-${idx + 1}-${p.slug}`,
        title: p.title,
        slug: p.slug,
        excerpt: p.excerpt,
        coverImage: p.coverImage,
        author: "Double Crown Healthcare Team",
        category: p.category,
        tags: p.tags,
        featured: p.featured,
        readingTime: p.readingTime,
        createdAt: new Date(Date.now() - (idx + 1) * 3 * 86400000).toISOString(),
    }));
}

let cachedBlogPosts: { data: BlogPostItem[]; expiresAt: number } | null = null;

async function getPublishedBlogPosts(): Promise<BlogPostItem[]> {
    if (cachedBlogPosts && Date.now() < cachedBlogPosts.expiresAt) {
        return cachedBlogPosts.data;
    }

    try {
        const dbPosts = await Promise.race([
            prisma.blogPost.findMany({
                where: { published: true },
                orderBy: { createdAt: "desc" },
            }),
            new Promise<never>((_, reject) =>
                setTimeout(() => reject(new Error("blog-posts-timeout")), 1200)
            ),
        ]);

        const posts =
            dbPosts.length > 0
                ? dbPosts.map((p) => ({
                      id: p.id,
                      title: p.title,
                      slug: p.slug,
                      excerpt: p.excerpt,
                      coverImage: p.coverImage,
                      author: p.author,
                      category: p.category,
                      tags: p.tags,
                      featured: p.featured,
                      readingTime: p.readingTime,
                      createdAt: p.createdAt.toISOString(),
                  }))
                : getFallbackPosts();

        cachedBlogPosts = { data: posts, expiresAt: Date.now() + 60_000 };
        return posts;
    } catch {
        const fallback = getFallbackPosts();
        cachedBlogPosts = { data: fallback, expiresAt: Date.now() + 30_000 };
        return fallback;
    }
}

export default async function BlogPage() {
    const initialPosts = await getPublishedBlogPosts();
    return <BlogPageClient initialPosts={initialPosts} />;
}
