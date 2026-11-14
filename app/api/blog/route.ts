import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { normalizeCoverImagePath } from "@/lib/blog-image";
import { BLOG_ROLES, requirePortal } from "@/lib/security";

export const dynamic = "force-dynamic";

import { SEED_POSTS } from "@/lib/blog-seed";

function getFallbackPosts(where: { category?: string; featured?: boolean; slug?: string }) {
    let result = SEED_POSTS.map((p, idx) => ({
        ...p,
        id: `seed-${idx + 1}-${p.slug}`,
        author: "Double Crown Healthcare Team",
        createdAt: new Date(Date.now() - (idx + 1) * 3 * 86400000).toISOString(),
        updatedAt: new Date(Date.now() - (idx + 1) * 3 * 86400000).toISOString(),
    }));

    if (where.category && where.category !== "All") {
        result = result.filter(p => p.category.toLowerCase() === where.category!.toLowerCase());
    }
    if (where.featured) {
        result = result.filter(p => p.featured);
    }
    if (where.slug) {
        result = result.filter(p => p.slug === where.slug);
    }
    return result;
}

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const featured = searchParams.get("featured");
    const slug = searchParams.get("slug");
    const all = searchParams.get("all");

    const where: Record<string, unknown> = {};

    if (all === "true") {
        const auth = await requirePortal(req, BLOG_ROLES);
        if (auth.response) return auth.response;
    } else {
        where.published = true;
    }

    if (category && category !== "All") {
        where.category = category;
    }
    if (featured === "true") {
        where.featured = true;
    }
    if (slug) {
        where.slug = slug;
    }

    try {
        const posts = await prisma.blogPost.findMany({
            where,
            orderBy: { createdAt: "desc" },
        });
        if (posts.length > 0) {
            return NextResponse.json(posts);
        }
        return NextResponse.json(getFallbackPosts({ category: category || undefined, featured: featured === "true", slug: slug || undefined }));
    } catch (error) {
        console.error("[blog] GET failed, serving fallback seed posts:", error);
        return NextResponse.json(getFallbackPosts({ category: category || undefined, featured: featured === "true", slug: slug || undefined }), { status: 200 });
    }
}

export async function POST(req: NextRequest) {
    const auth = await requirePortal(req, BLOG_ROLES, true);
    if (auth.response) return auth.response;
    try {
        const body = await req.json();
        const {
            title,
            slug,
            excerpt,
            content,
            coverImage,
            author,
            category,
            tags,
            published,
            featured,
            seoTitle,
            seoDescription,
            readingTime,
        } = body;

        if (!title || !slug || !excerpt || !content) {
            return NextResponse.json(
                { error: "Title, slug, excerpt, and content are required." },
                { status: 400 }
            );
        }

        const post = await prisma.blogPost.create({
            data: {
                title,
                slug,
                excerpt,
                content,
                coverImage: normalizeCoverImagePath(coverImage),
                author: author || "Double Crown Healthcare",
                category: category || "Care Advice",
                tags: tags || null,
                published: published ?? false,
                featured: featured ?? false,
                seoTitle: seoTitle || null,
                seoDescription: seoDescription || null,
                readingTime: readingTime ?? 5,
            },
        });

        const user = auth.user;
        {
            const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
            await prisma.auditLog.create({
                data: {
                    userId: user.id,
                    userName: user.name,
                    userRole: user.role,
                    action: "blog.create",
                    entityType: "BlogPost",
                    entityId: post.id,
                    details: JSON.stringify({ title: post.title }),
                    ipAddress: ip,
                }
            });
        }

        return NextResponse.json(post, { status: 201 });
    } catch (error) {
        console.error("Blog post creation error:", error);
        return NextResponse.json(
            { error: "Failed to create blog post." },
            { status: 500 }
        );
    }
}
