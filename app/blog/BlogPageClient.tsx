"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
    BookOpen,
    Calendar,
    Clock,
    Tag,
    ArrowRight,
    Sparkles,
} from "lucide-react";
import { BlogImage } from "@/components/blog/BlogImage";

export interface BlogPostItem {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    coverImage: string | null;
    author: string;
    category: string;
    tags: string | null;
    featured: boolean;
    readingTime: number;
    createdAt: string;
}

const CATEGORIES = [
    "All",
    "Care Advice",
    "Family Support",
    "Industry News",
    "Company Updates",
];

export default function BlogPageClient({ initialPosts = [] }: { initialPosts?: BlogPostItem[] }) {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredPosts = useMemo(() => {
        if (activeCategory === "All") return initialPosts;
        return initialPosts.filter(
            (p) => p.category.toLowerCase() === activeCategory.toLowerCase()
        );
    }, [initialPosts, activeCategory]);

    const featuredPosts = filteredPosts.filter((p) => p.featured);
    const regularPosts = filteredPosts.filter((p) => !p.featured);

    return (
        <>
            {/* ══════════ HERO SECTION ══════════ */}
            <section className="relative pt-12 pb-14 sm:pt-16 sm:pb-20 bg-gradient-to-b from-slate-50 via-white to-white overflow-hidden border-b border-slate-100">
                {/* Brand Specular Ambience */}
                <div className="absolute -top-20 left-1/4 w-96 h-96 bg-[#004aad]/5 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute top-10 right-10 w-80 h-80 bg-[#e61937]/5 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-20 right-1/3 w-72 h-72 bg-[#f59e0b]/5 rounded-full blur-3xl pointer-events-none" />

                {/* Top Lip Brand Spectrum Line */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#004aad]/40 via-[#e61937]/40 via-[#f59e0b]/40 to-transparent" />

                <div className="relative mx-auto max-w-site px-4 sm:px-6 lg:px-8 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#004aad] bg-blue-50/90 border border-blue-200/70 shadow-xs mb-5">
                        <span className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#004aad]" />
                            <span className="w-1.5 h-1.5 rounded-full bg-[#e61937]" />
                            <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]" />
                        </span>
                        <BookOpen className="h-3.5 w-3.5 text-[#004aad]" />
                        <span>Knowledge Hub &amp; Family Guidance</span>
                    </div>

                    <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-navy-950 tracking-tight">
                        Care Insights,{" "}
                        <span className="bg-gradient-to-r from-[#004aad] via-[#e61937] to-[#f59e0b] bg-clip-text text-transparent">
                            Guidance &amp; News
                        </span>
                    </h1>

                    <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
                        Expert Scottish social care perspectives, practical family advice, and updates from the team at Double Crown Healthcare.
                    </p>
                </div>
            </section>

            {/* ══════════ CATEGORY FILTERS (Ceramic Capsule Strip) ══════════ */}
            <section className="bg-white/90 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-30 shadow-xs">
                <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
                    <div className="flex gap-2 overflow-x-auto py-3.5 scrollbar-hide">
                        {CATEGORIES.map((cat) => {
                            const isActive = activeCategory === cat;
                            return (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all pressable-lift ${
                                        isActive
                                            ? "bg-[#004aad] text-white shadow-md shadow-[#004aad]/25"
                                            : "bg-slate-50 text-slate-700 border border-slate-200/80 hover:bg-slate-100 hover:text-navy-900"
                                    }`}
                                >
                                    {cat}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ══════════ BLOG CONTENT ══════════ */}
            <section className="bg-gradient-to-b from-slate-50 via-white to-slate-50 py-12 sm:py-16">
                <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
                    {filteredPosts.length === 0 ? (
                        <div className="text-center py-20 rounded-3xl bg-white border border-dashed border-slate-200 shadow-xs p-8 max-w-md mx-auto">
                            <div className="h-16 w-16 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto mb-4">
                                <BookOpen className="h-8 w-8 text-[#004aad]" />
                            </div>
                            <h3 className="font-display text-xl font-bold text-navy-950 mb-2">
                                No articles found
                            </h3>
                            <p className="text-slate-600 text-sm">
                                {activeCategory !== "All"
                                    ? `No articles in "${activeCategory}" yet. Try selecting "All".`
                                    : "Articles are currently being prepared. Check back shortly!"}
                            </p>
                        </div>
                    ) : (
                        <>
                            {/* Featured Post */}
                            {featuredPosts.length > 0 && (
                                <div className="mb-12">
                                    {featuredPosts.map((post) => (
                                        <div key={post.id} className="mb-8">
                                            <Link href={`/blog/${post.slug}`}>
                                                <div className="group relative rounded-3xl border border-slate-200/90 bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 pressable-lift">
                                                    <div className="grid md:grid-cols-12 items-stretch">
                                                        <div className="relative md:col-span-6 aspect-[16/10] md:aspect-auto bg-slate-100 overflow-hidden min-h-[260px]">
                                                            <BlogImage
                                                                src={post.coverImage}
                                                                alt={post.title}
                                                            />
                                                            <div className="absolute top-4 left-4">
                                                                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-navy-950 shadow-xs">
                                                                    <Sparkles className="h-3 w-3" />
                                                                    Featured Guide
                                                                </span>
                                                            </div>
                                                        </div>
                                                        <div className="p-7 sm:p-10 md:col-span-6 flex flex-col justify-center">
                                                            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#004aad] bg-blue-50 border border-blue-100 rounded-full px-3 py-1 w-fit mb-3">
                                                                <Tag className="h-3 w-3" />
                                                                {post.category}
                                                            </div>
                                                            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-950 group-hover:text-[#004aad] transition-colors mb-3 leading-snug">
                                                                {post.title}
                                                            </h2>
                                                            <p className="text-slate-600 leading-relaxed mb-6 line-clamp-3 text-sm sm:text-base">
                                                                {post.excerpt}
                                                            </p>
                                                            <div className="flex items-center gap-4 text-xs font-medium text-slate-500 pt-4 border-t border-slate-100">
                                                                <span className="flex items-center gap-1.5">
                                                                    <Calendar className="h-3.5 w-3.5 text-[#e61937]" />
                                                                    {new Date(
                                                                        post.createdAt
                                                                    ).toLocaleDateString("en-GB", {
                                                                        day: "numeric",
                                                                        month: "short",
                                                                        year: "numeric",
                                                                    })}
                                                                </span>
                                                                <span className="flex items-center gap-1.5">
                                                                    <Clock className="h-3.5 w-3.5 text-[#b45309]" />
                                                                    {post.readingTime} min read
                                                                </span>
                                                            </div>
                                                            <div className="mt-6">
                                                                <span className="inline-flex items-center gap-2 text-sm font-bold text-[#004aad] group-hover:gap-3 transition-all">
                                                                    Read Full Article
                                                                    <ArrowRight className="h-4 w-4" />
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Regular Posts Grid */}
                            {regularPosts.length > 0 && (
                                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                                    {regularPosts.map((post) => (
                                        <div key={post.id}>
                                            <Link href={`/blog/${post.slug}`} className="block h-full">
                                                <div className="group rounded-3xl border border-slate-200/90 bg-white overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 h-full flex flex-col pressable-lift">
                                                    <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                                                        <BlogImage
                                                            src={post.coverImage}
                                                            alt={post.title}
                                                        />
                                                        <div className="absolute top-3 left-3">
                                                            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[#004aad] border border-blue-100 shadow-xs">
                                                                {post.category}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="p-6 flex flex-col flex-1">
                                                        <h3 className="font-display text-base sm:text-lg font-bold text-navy-950 group-hover:text-[#004aad] transition-colors mb-2 line-clamp-2 leading-snug">
                                                            {post.title}
                                                        </h3>
                                                        <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-3 flex-1">
                                                            {post.excerpt}
                                                        </p>
                                                        <div className="flex items-center justify-between text-xs text-slate-500 pt-4 border-t border-slate-100 font-medium">
                                                            <span className="flex items-center gap-1.5">
                                                                <Calendar className="h-3.5 w-3.5 text-[#e61937]" />
                                                                {new Date(
                                                                    post.createdAt
                                                                ).toLocaleDateString("en-GB", {
                                                                    day: "numeric",
                                                                    month: "short",
                                                                    year: "numeric",
                                                                })}
                                                            </span>
                                                            <span className="flex items-center gap-1.5">
                                                                <Clock className="h-3.5 w-3.5 text-[#b45309]" />
                                                                {post.readingTime} min read
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </section>
        </>
    );
}
