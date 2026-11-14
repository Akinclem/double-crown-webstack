"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { BlogImage } from "@/components/blog/BlogImage";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { marked } from "marked";
import { SITE } from "@/lib/constants";
import {
    ArrowLeft,
    BookOpen,
    Calendar,
    Clock,
    Tag,
    User,
    Loader2,
    Link2,
    Facebook,
    Linkedin,
    Twitter,
    CheckCircle,
    ArrowRight,
    Phone,
    Mail,
    Shield,
    Award,
    Sparkles,
} from "lucide-react";

interface BlogPost {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    coverImage: string | null;
    author: string;
    category: string;
    tags: string | null;
    featured: boolean;
    seoTitle: string | null;
    seoDescription: string | null;
    readingTime: number;
    createdAt: string;
}

export default function BlogPostClient() {
    const params = useParams();
    const slug = params.slug as string;

    const [post, setPost] = useState<BlogPost | null>(null);
    const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        async function fetchPost() {
            try {
                const res = await fetch(`/api/blog?slug=${slug}`);
                const data = await res.json();
                if (data.length > 0) {
                    setPost(data[0]);
                    // Fetch related posts from same category
                    const relRes = await fetch(
                        `/api/blog?category=${encodeURIComponent(data[0].category)}`
                    );
                    const relData = await relRes.json();
                    setRelatedPosts(
                        relData
                            .filter((p: BlogPost) => p.id !== data[0].id)
                            .slice(0, 3)
                    );
                }
            } catch {
                /* ignore */
            } finally {
                setLoading(false);
            }
        }
        fetchPost();
    }, [slug]);

    // Update page title
    useEffect(() => {
        if (post) {
            document.title = post.seoTitle || `${post.title} | Double Crown Healthcare`;
            const metaDesc = document.querySelector('meta[name="description"]');
            if (metaDesc && post.seoDescription) {
                metaDesc.setAttribute("content", post.seoDescription);
            }
        }
    }, [post]);

    function copyLink() {
        navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }

    function shareUrl(platform: string) {
        const url = encodeURIComponent(window.location.href);
        const title = encodeURIComponent(post?.title || "");
        const urls: Record<string, string> = {
            facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
            linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
            twitter: `https://twitter.com/intent/tweet?url=${url}&text=${title}`,
        };
        window.open(urls[platform], "_blank", "width=600,height=400");
    }

    if (loading) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center bg-gradient-to-b from-slate-50 via-white to-slate-50 px-4">
                <div className="p-8 rounded-3xl bg-white border border-slate-200/80 shadow-md flex flex-col items-center text-center max-w-sm">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center mb-4">
                        <Loader2 className="h-6 w-6 animate-spin text-[#004aad]" />
                    </div>
                    <p className="font-display font-bold text-navy-900 text-lg">Loading Article</p>
                    <p className="text-xs text-slate-500 mt-1">Preparing verified clinical &amp; care guidance...</p>
                </div>
            </div>
        );
    }

    if (!post) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center bg-gradient-to-b from-slate-50 via-white to-slate-50 px-4">
                <div className="p-10 rounded-3xl bg-white border border-slate-200/80 shadow-lg flex flex-col items-center text-center max-w-md">
                    <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center mb-4">
                        <BookOpen className="h-7 w-7 text-[#e61937]" />
                    </div>
                    <h1 className="font-display text-2xl font-bold text-navy-950">Article Not Found</h1>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        This article may have been archived or the URL address was modified.
                    </p>
                    <Link
                        href="/blog"
                        className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#004aad] text-white text-sm font-semibold shadow-md hover:bg-[#003882] transition-colors pressable-lift"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Knowledge Hub
                    </Link>
                </div>
            </div>
        );
    }

    const parsedTags: string[] = post.tags ? JSON.parse(post.tags) : [];

    return (
        <>
            {/* ══════════ HERO SECTION (Cupertino Ceramic White & 3D Clay Spectrum) ══════════ */}
            <section className="relative pt-10 pb-12 sm:pt-14 sm:pb-16 bg-gradient-to-b from-slate-50 via-white to-white overflow-hidden border-b border-slate-100">
                {/* Brand Specular Ambience */}
                <div className="absolute -top-24 left-1/4 w-96 h-96 bg-[#004aad]/5 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute top-10 right-10 w-80 h-80 bg-[#e61937]/5 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-20 right-1/3 w-72 h-72 bg-[#f59e0b]/5 rounded-full blur-3xl pointer-events-none" />
                
                {/* Top Lip Brand Spectrum Line */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#004aad]/40 via-[#e61937]/40 via-[#f59e0b]/40 to-transparent" />

                <div className="relative mx-auto max-w-site px-4 sm:px-6 lg:px-8">
                    {/* Navigation Bar / Breadcrumbs */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35 }}
                        className="flex items-center justify-between gap-4 mb-6"
                    >
                        <Link
                            href="/blog"
                            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200/90 rounded-full px-4 py-2 shadow-xs hover:border-[#004aad]/50 hover:text-[#004aad] transition-all pressable-lift"
                        >
                            <ArrowLeft className="h-3.5 w-3.5 text-[#004aad]" />
                            <span>Back to Knowledge Hub</span>
                        </Link>

                        <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-slate-500">
                            <Link href="/" className="hover:text-[#004aad] transition-colors">Home</Link>
                            <span>/</span>
                            <Link href="/blog" className="hover:text-[#004aad] transition-colors">Blog</Link>
                            <span>/</span>
                            <span className="text-slate-800 font-semibold truncate max-w-[200px]">{post.category}</span>
                        </div>
                    </motion.div>

                    {/* Title & Metadata Pod */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: 0.08 }}
                        className="max-w-4xl"
                    >
                        {/* 3D Clay Category Badge */}
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#004aad] bg-blue-50/90 border border-blue-200/70 shadow-xs mb-5">
                            <span className="flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#004aad]" />
                                <span className="w-1.5 h-1.5 rounded-full bg-[#e61937]" />
                                <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]" />
                            </span>
                            <Tag className="h-3.5 w-3.5 text-[#004aad]" />
                            <span>{post.category}</span>
                        </div>

                        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-950 tracking-tight leading-[1.2]">
                            {post.title}
                        </h1>

                        {post.excerpt && (
                            <p className="mt-4 text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-3xl">
                                {post.excerpt}
                            </p>
                        )}

                        {/* Tactile 3D Clay Metadata Strip */}
                        <div className="flex flex-wrap items-center gap-3 mt-6 pt-6 border-t border-slate-200/70">
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-slate-200/80 shadow-xs text-xs font-semibold text-slate-800">
                                <div className="w-5 h-5 rounded-full bg-blue-100 text-[#004aad] flex items-center justify-center font-bold text-[10px]">
                                    <User className="h-3 w-3 text-[#004aad]" />
                                </div>
                                <span>{post.author || "Double Crown Team"}</span>
                            </div>

                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-slate-200/80 shadow-xs text-xs font-medium text-slate-700">
                                <Calendar className="h-3.5 w-3.5 text-[#e61937]" />
                                <span>
                                    {new Date(post.createdAt).toLocaleDateString("en-GB", {
                                        day: "numeric",
                                        month: "long",
                                        year: "numeric",
                                    })}
                                </span>
                            </div>

                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-slate-200/80 shadow-xs text-xs font-medium text-slate-700">
                                <Clock className="h-3.5 w-3.5 text-[#b45309]" />
                                <span>{post.readingTime} min read</span>
                            </div>

                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-50/90 border border-emerald-200/70 shadow-xs text-xs font-semibold text-emerald-800">
                                <Shield className="h-3.5 w-3.5 text-emerald-600" />
                                <span>Care Inspectorate Regulated</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ══════════ COVER IMAGE (Cupertino Ceramic Bezel) ══════════ */}
            {post.coverImage && (
                <section className="bg-white pt-6 pb-2">
                    <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="p-2 sm:p-3 bg-white rounded-3xl border border-slate-200/90 shadow-[0_16px_40px_rgba(15,23,42,0.08)] ring-1 ring-slate-900/5"
                        >
                            <div className="relative aspect-[16/8] rounded-2xl overflow-hidden bg-slate-100">
                                <BlogImage
                                    src={post.coverImage}
                                    alt={post.title}
                                />
                            </div>
                        </motion.div>
                    </div>
                </section>
            )}

            {/* ══════════ ARTICLE CONTENT & SIDEBAR ══════════ */}
            <section className="bg-white py-12 sm:py-16">
                <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                        {/* Main Content Column */}
                        <div className="lg:col-span-8">
                            <motion.article
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.25 }}
                                className="prose prose-lg max-w-none text-justify prose-headings:text-left prose-headings:font-display prose-headings:text-navy-950 prose-headings:font-bold prose-p:text-slate-700 prose-p:leading-relaxed prose-a:text-[#004aad] prose-a:font-semibold hover:prose-a:text-[#003882] prose-li:text-slate-700 prose-strong:text-navy-900 prose-ul:space-y-1.5"
                                dangerouslySetInnerHTML={{ 
                                    __html: marked.parse(
                                        post.content
                                            .replace(/020\s*7123\s*4567/g, SITE.phoneDisplay)
                                            .replace(/carebusinessgroup\.com/gi, "dccare.uk")
                                            .replace(/info@carebusiness\.co\.uk/g, SITE.email), 
                                        { breaks: true }
                                    ) as string 
                                }}
                            />

                            {/* Tags in 3D Clay Pills */}
                            {parsedTags.length > 0 && (
                                <div className="mt-12 pt-8 border-t border-slate-200/80">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mr-2 flex items-center gap-1.5">
                                            <Tag className="h-3.5 w-3.5 text-[#004aad]" />
                                            Topic Tags:
                                        </span>
                                        {parsedTags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="text-xs font-semibold bg-slate-50 text-slate-700 border border-slate-200/80 rounded-full px-3.5 py-1 hover:border-[#004aad]/40 hover:text-[#004aad] transition-colors"
                                            >
                                                #{tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Sidebar Column */}
                        <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
                            {/* Book Care CTA Card (Rich Spectrum Ceramic Navy) */}
                            <div className="bg-gradient-to-br from-[#0a192f] via-[#0d2244] to-[#123060] text-white rounded-3xl p-7 shadow-xl border border-white/10 relative overflow-hidden group">
                                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#004aad] via-[#e61937] to-[#f59e0b]" />
                                <div className="relative">
                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 border border-amber-400/40 px-3.5 py-1 text-xs font-bold text-amber-300 mb-4">
                                        <Sparkles className="h-3.5 w-3.5 text-amber-300" /> Free Assessment
                                    </span>
                                    <h3 className="font-display text-xl font-bold text-white mb-2 leading-snug">Need Personalised Home Care in Glasgow?</h3>
                                    <p className="text-sm text-slate-300 leading-relaxed mb-6">
                                        Speak directly with our clinical care coordinators for a complimentary, no-obligation assessment tailored to your family&apos;s routine.
                                    </p>
                                    <Link
                                        href="/free-assessment"
                                        className="btn-shimmer pressable-lift w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#004aad] to-[#0066ee] py-3.5 font-bold text-white shadow-lg hover:shadow-xl transition-all"
                                    >
                                        <span>Book Care Assessment</span>
                                        <ArrowRight className="h-4 w-4" />
                                    </Link>
                                </div>
                            </div>

                            {/* About Double Crown Info Board (Ceramic White) */}
                            <div className="bg-white border border-slate-200/90 rounded-3xl p-6 space-y-5 shadow-sm">
                                <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
                                    <div className="w-7 h-7 rounded-xl bg-blue-50 text-[#004aad] flex items-center justify-center font-bold text-xs">
                                        DC
                                    </div>
                                    <h3 className="font-display text-base font-bold text-navy-950">About {SITE.shortName}</h3>
                                </div>
                                <ul className="space-y-3.5">
                                    <li className="flex gap-3 text-sm text-slate-700">
                                        <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center shrink-0 mt-0.5">
                                            <Shield className="h-4 w-4 text-[#004aad]" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-navy-950 text-xs">Care Inspectorate Registered</p>
                                            <p className="text-xs text-slate-500">Regulated under Scottish Standards</p>
                                        </div>
                                    </li>
                                    <li className="flex gap-3 text-sm text-slate-700">
                                        <div className="w-8 h-8 rounded-xl bg-red-50 flex items-center justify-center shrink-0 mt-0.5">
                                            <Award className="h-4 w-4 text-[#e61937]" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-navy-950 text-xs">SSSC Regulated Care Staff</p>
                                            <p className="text-xs text-slate-500">Fully vetted, PVG-checked professionals</p>
                                        </div>
                                    </li>
                                    <li className="flex gap-3 text-sm text-slate-700">
                                        <div className="w-8 h-8 rounded-xl bg-amber-50 flex items-center justify-center shrink-0 mt-0.5">
                                            <Phone className="h-4 w-4 text-[#b45309]" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-navy-950 text-xs">24/7 Rapid Response</p>
                                            <a href={`tel:${SITE.phone}`} className="text-xs text-[#004aad] font-semibold hover:underline">{SITE.phoneDisplay}</a>
                                        </div>
                                    </li>
                                    <li className="flex gap-3 text-sm text-slate-700">
                                        <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center shrink-0 mt-0.5">
                                            <Mail className="h-4 w-4 text-[#004aad]" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-navy-950 text-xs">Direct Support Desk</p>
                                            <a href={`mailto:${SITE.email}`} className="text-xs text-[#004aad] font-semibold hover:underline">{SITE.email}</a>
                                        </div>
                                    </li>
                                </ul>
                            </div>

                            {/* Share Widget (Tactile Clay Buttons) */}
                            <div className="bg-white border border-slate-200/90 rounded-3xl p-6 shadow-sm">
                                <h3 className="font-display text-sm font-bold text-navy-950 mb-3">Share This Article</h3>
                                <div className="flex flex-col gap-2.5">
                                    <button
                                        onClick={copyLink}
                                        className="w-full inline-flex items-center justify-between gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-800 hover:bg-slate-100 transition-colors pressable-lift"
                                    >
                                        <span className="flex items-center gap-2">
                                            <Link2 className="h-3.5 w-3.5 text-[#004aad]" />
                                            <span>{copied ? "Link Copied to Clipboard!" : "Copy Article Link"}</span>
                                        </span>
                                        {copied && <CheckCircle className="h-4 w-4 text-emerald-600" />}
                                    </button>
                                    <button
                                        onClick={() => shareUrl("facebook")}
                                        className="w-full inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl bg-[#1877F2]/10 text-[#1877F2] border border-[#1877F2]/20 hover:bg-[#1877F2]/20 transition-colors pressable-lift"
                                    >
                                        <Facebook className="h-3.5 w-3.5" /> Share on Facebook
                                    </button>
                                    <button
                                        onClick={() => shareUrl("linkedin")}
                                        className="w-full inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl bg-[#0A66C2]/10 text-[#0A66C2] border border-[#0A66C2]/20 hover:bg-[#0A66C2]/20 transition-colors pressable-lift"
                                    >
                                        <Linkedin className="h-3.5 w-3.5" /> Share on LinkedIn
                                    </button>
                                    <button
                                        onClick={() => shareUrl("twitter")}
                                        className="w-full inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl bg-slate-100 text-slate-800 border border-slate-200 hover:bg-slate-200/70 transition-colors pressable-lift"
                                    >
                                        <Twitter className="h-3.5 w-3.5" /> Share on Twitter / X
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════ RELATED ARTICLES (Ceramic 3D Clay Cards) ══════════ */}
            {relatedPosts.length > 0 && (
                <section className="bg-gradient-to-b from-slate-50 via-white to-slate-50 py-16 sm:py-20 border-t border-slate-100">
                    <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-950">
                                Related{" "}
                                <span className="bg-gradient-to-r from-[#004aad] via-[#e61937] to-[#f59e0b] bg-clip-text text-transparent">
                                    Articles
                                </span>
                            </h2>
                            <Link href="/blog" className="text-xs font-bold uppercase tracking-wider text-[#004aad] hover:underline flex items-center gap-1">
                                View All Articles <ArrowRight className="h-3 w-3" />
                            </Link>
                        </div>
                        <div className="grid md:grid-cols-3 gap-6">
                            {relatedPosts.map((rel, idx) => (
                                <motion.div
                                    key={rel.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: 0.45,
                                        delay: idx * 0.1,
                                    }}
                                >
                                    <Link href={`/blog/${rel.slug}`} className="block h-full">
                                        <div className="group rounded-3xl border border-slate-200/90 bg-white overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 h-full flex flex-col pressable-lift">
                                            <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                                                <BlogImage
                                                    src={rel.coverImage}
                                                    alt={rel.title}
                                                />
                                                <div className="absolute top-3 left-3">
                                                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[#004aad] border border-blue-100 shadow-xs">
                                                        {rel.category}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="p-6 flex flex-col flex-1">
                                                <h3 className="font-display text-base font-bold text-navy-950 group-hover:text-[#004aad] transition-colors mb-2 line-clamp-2 leading-snug">
                                                    {rel.title}
                                                </h3>
                                                <p className="text-slate-600 text-sm line-clamp-2 flex-1 leading-relaxed">
                                                    {rel.excerpt}
                                                </p>
                                                <div className="flex items-center justify-between pt-4 mt-4 border-t border-slate-100">
                                                    <span className="text-xs text-slate-500 font-medium">
                                                        {rel.readingTime} min read
                                                    </span>
                                                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#004aad] group-hover:gap-1.5 transition-all">
                                                        Read Article
                                                        <ArrowRight className="h-3 w-3" />
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </>
    );
}
