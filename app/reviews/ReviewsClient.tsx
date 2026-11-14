"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Star, Send, CheckCircle2, Loader2, Quote, Sparkles, ShieldCheck, ThumbsUp, Award } from "lucide-react";
import { HoneypotField } from "@/components/ui/HoneypotField";
import { ScrollReveal, ScrollRevealGroup, ScrollRevealItem } from "@/components/ui/ScrollReveal";
import { InfiniteMovingCards } from "@/components/ui/InfiniteMovingCards";

interface Review {
    id: string;
    reviewerName: string;
    relationship: string;
    rating: number;
    title: string | null;
    content: string;
    createdAt: string;
}

const RELATIONSHIPS = [
    "Family Member",
    "Client",
    "Friend of Client",
    "Professional Partner",
    "Other",
];

function StarRating({
    rating,
    onRate,
    interactive = false,
}: {
    rating: number;
    onRate?: (r: number) => void;
    interactive?: boolean;
}) {
    const [hover, setHover] = useState(0);

    return (
        <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <button
                    key={star}
                    type="button"
                    disabled={!interactive}
                    onClick={() => onRate?.(star)}
                    onMouseEnter={() => interactive && setHover(star)}
                    onMouseLeave={() => interactive && setHover(0)}
                    className={interactive ? "cursor-pointer transition-transform hover:scale-115" : "cursor-default"}
                >
                    <Star
                        className={`h-5 w-5 transition-all duration-200 ${star <= (hover || rating)
                            ? "text-[#f59e0b] fill-[#f59e0b] drop-shadow-sm"
                            : "text-slate-200"
                            }`}
                    />
                </button>
            ))}
        </div>
    );
}

export default function ReviewsClient() {
    const [reviews, setReviews] = useState<Review[]>([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [rating, setRating] = useState(5);

    useEffect(() => {
        fetch("/api/reviews?approved=true")
            .then((r) => r.json())
            .then((data) => {
                if (Array.isArray(data)) {
                    setReviews(data);
                }
            })
            .catch(() => { })
            .finally(() => setLoading(false));
    }, []);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (rating === 0) {
            setError("Please select a star rating.");
            return;
        }

        setSubmitting(true);
        setError(null);

        const form = e.currentTarget;
        const formData = new FormData(form);

        const body = {
            reviewerName: formData.get("reviewerName"),
            relationship: formData.get("relationship"),
            rating,
            title: formData.get("title"),
            content: formData.get("content"),
        };

        try {
            const res = await fetch("/api/reviews", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || "Something went wrong");
            }

            setSubmitted(true);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to submit. Please try again.");
        } finally {
            setSubmitting(false);
        }
    }

    const averageRating =
        reviews.length > 0
            ? Math.round(
                (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length) * 10
            ) / 10
            : 5.0;

    const movingTestimonials = reviews.map((r) => ({
        quote: r.content,
        name: r.reviewerName,
        relation: r.relationship,
        rating: r.rating,
    }));

    return (
        <>
            {/* Header */}
            <section className="page-header">
                <div className="relative mx-auto max-w-site px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-4 py-1.5 text-xs sm:text-sm font-bold text-[#004aad] mb-6 shadow-sm"
                    >
                        <Sparkles className="h-4 w-4 text-[#f59e0b]" />
                        Verified Scottish Client Feedback &middot; SSSC &amp; Care Inspectorate Standard
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="font-display text-4xl sm:text-5xl font-extrabold text-navy-950 tracking-tight"
                    >
                        Client Reviews &amp; Testimonials
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto font-medium leading-relaxed"
                    >
                        Hear directly from the individuals and families we support across Renfrewshire, North Ayrshire, and Glasgow. Real feedback reflecting our standard of care.
                    </motion.p>
                </div>
            </section>

            {/* Stats - 3D Ceramic Tri-Color Cards */}
            <section className="bg-slate-50/70 py-12 border-b border-slate-200/80">
                <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
                    <ScrollRevealGroup className="grid sm:grid-cols-3 gap-6" staggerDelay={0.1}>
                        {/* Stat 1: Rating */}
                        <ScrollRevealItem>
                            <div className="relative bg-white rounded-3xl p-6 border border-slate-200/80 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.05)] text-center overflow-hidden">
                                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#f59e0b] to-amber-500" />
                                <div className="text-4xl sm:text-5xl font-extrabold text-navy-950 tracking-tight">
                                    {reviews.length > 0 ? averageRating : "5.0"}
                                </div>
                                <div className="mt-2 flex justify-center">
                                    <StarRating rating={Math.round(averageRating)} />
                                </div>
                                <p className="mt-2 text-xs font-bold text-slate-500 uppercase tracking-wider">Average Rating</p>
                                <p className="text-xs text-slate-400 mt-0.5">
                                    {reviews.length > 0 ? `${reviews.length} Verified Submissions` : "Verified Client Standard"}
                                </p>
                            </div>
                        </ScrollRevealItem>

                        {/* Stat 2: Recommendation */}
                        <ScrollRevealItem>
                            <div className="relative bg-white rounded-3xl p-6 border border-slate-200/80 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.05)] text-center overflow-hidden">
                                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#e61937] to-rose-500" />
                                <div className="text-4xl sm:text-5xl font-extrabold text-navy-950 tracking-tight">
                                    {reviews.length > 0
                                        ? Math.round(
                                            (reviews.filter((r) => r.rating >= 4).length / reviews.length) * 100
                                        )
                                        : 100}
                                    %
                                </div>
                                <div className="mt-2 flex justify-center items-center gap-1 text-[#e61937] font-bold text-sm">
                                    <ThumbsUp className="h-4 w-4" /> Highly Commended
                                </div>
                                <p className="mt-2 text-xs font-bold text-slate-500 uppercase tracking-wider">Would Recommend</p>
                                <p className="text-xs text-slate-400 mt-0.5">Families &amp; Clients Surveyed</p>
                            </div>
                        </ScrollRevealItem>

                        {/* Stat 3: Regulatory Standard */}
                        <ScrollRevealItem>
                            <div className="relative bg-white rounded-3xl p-6 border border-slate-200/80 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.05)] text-center overflow-hidden">
                                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#004aad] to-blue-500" />
                                <div className="text-4xl sm:text-5xl font-extrabold text-[#004aad] tracking-tight">Grade 4</div>
                                <div className="mt-2 flex justify-center items-center gap-1 text-[#004aad] font-bold text-sm">
                                    <Award className="h-4 w-4" /> &quot;Good&quot; Rating
                                </div>
                                <p className="mt-2 text-xs font-bold text-slate-500 uppercase tracking-wider">Care Inspectorate</p>
                                <p className="text-xs text-slate-400 mt-0.5">CS2025000100 &middot; SSSC Standards</p>
                            </div>
                        </ScrollRevealItem>
                    </ScrollRevealGroup>
                </div>
            </section>

            {/* Reviews Showcase - Gliding Show & 3D Ceramic Cards */}
            <section className="bg-white py-16 sm:py-24 border-b border-slate-100 overflow-hidden">
                <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
                    <ScrollReveal className="text-center mb-12">
                        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-950 tracking-tight">
                            What Our Clients &amp; Families Say
                        </h2>
                        <p className="mt-2 text-slate-600 text-base max-w-xl mx-auto">
                            Every review is independently submitted by clients, family members, or health professionals.
                        </p>
                    </ScrollReveal>

                    {loading ? (
                        <div className="flex justify-center py-16">
                            <Loader2 className="h-8 w-8 animate-spin text-[#004aad]" />
                        </div>
                    ) : reviews.length > 0 ? (
                        <div className="space-y-12">
                            {/* Gliding Showcase */}
                            <InfiniteMovingCards items={movingTestimonials} direction="left" speed="normal" />

                            {/* Full Grid View */}
                            <ScrollRevealGroup className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
                                {reviews.map((review, i) => {
                                    const lipColor = i % 3 === 0 
                                        ? "from-[#004aad] to-blue-500" 
                                        : i % 3 === 1 
                                            ? "from-[#e61937] to-rose-500" 
                                            : "from-[#f59e0b] to-amber-500";
                                    const avatarBg = i % 3 === 0
                                        ? "bg-blue-100 text-[#004aad]"
                                        : i % 3 === 1
                                            ? "bg-rose-100 text-[#e61937]"
                                            : "bg-amber-100 text-[#b45309]";

                                    return (
                                        <ScrollRevealItem key={review.id}>
                                            <div className="relative bg-white rounded-3xl p-7 sm:p-8 border border-slate-200/80 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.05)] hover:shadow-[0_16px_40px_-12px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 group overflow-hidden h-full flex flex-col justify-between">
                                                {/* Top Brand Spectrum Lip */}
                                                <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${lipColor}`} />

                                                <div>
                                                    <div className="flex items-start justify-between mb-4">
                                                        <StarRating rating={review.rating} />
                                                        <div className="h-8 w-8 rounded-xl bg-slate-50 text-slate-400 group-hover:text-[#004aad] flex items-center justify-center transition-colors">
                                                            <Quote className="h-4 w-4" />
                                                        </div>
                                                    </div>

                                                    {review.title && (
                                                        <h3 className="font-display text-lg font-bold text-navy-950 mb-2.5 tracking-tight leading-snug">
                                                            {review.title}
                                                        </h3>
                                                    )}

                                                    <p className="text-slate-600 text-sm leading-relaxed font-normal">
                                                        {review.content}
                                                    </p>
                                                </div>

                                                <div className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-3">
                                                    <div className={`h-10 w-10 rounded-xl ${avatarBg} font-bold text-sm flex items-center justify-center shrink-0`}>
                                                        {review.reviewerName.charAt(0)}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="font-bold text-navy-950 text-sm truncate flex items-center gap-1.5">
                                                            {review.reviewerName}
                                                            <ShieldCheck className="h-3.5 w-3.5 text-[#004aad] shrink-0" />
                                                        </p>
                                                        <p className="text-xs text-slate-500 truncate">{review.relationship}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </ScrollRevealItem>
                                    );
                                })}
                            </ScrollRevealGroup>
                        </div>
                    ) : (
                        <ScrollReveal>
                            <div className="relative rounded-3xl border border-slate-200/80 bg-slate-50/50 py-14 px-8 text-center shadow-inner w-full mx-auto">
                                <div className="flex justify-center gap-1.5 mb-5">
                                    {[...Array(5)].map((_, i) => (
                                        <Sparkles key={i} className="h-6 w-6 text-[#f59e0b]" />
                                    ))}
                                </div>
                                <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 border border-amber-200 px-4 py-1.5 text-xs font-bold text-[#b45309] mb-4 tracking-wider uppercase shadow-sm">
                                    <Sparkles className="h-3.5 w-3.5 text-[#f59e0b]" /> Verified Reviews
                                </span>
                                <h3 className="font-display text-2xl font-bold text-navy-950">
                                    Family Reviews On Their Way
                                </h3>
                                <p className="mt-3 text-slate-600 text-base max-w-lg mx-auto leading-relaxed">
                                    As our clients and families share their experiences, approved reviews will appear here in our gliding showcase. Share your experience below!
                                </p>
                            </div>
                        </ScrollReveal>
                    )}
                </div>
            </section>

            {/* Submit a Review - 3D Ceramic Card */}
            <section className="bg-slate-50/60 py-16 sm:py-24">
                <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
                    <ScrollReveal className="text-center mb-10">
                        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-4 py-1 text-xs font-bold text-[#004aad] mb-3">
                            Your Voice Matters
                        </div>
                        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
                            Share Your <span className="bg-gradient-to-r from-[#004aad] via-[#e61937] to-[#f59e0b] bg-clip-text text-transparent">Experience</span>
                        </h2>
                        <p className="mt-3 text-slate-600 text-base max-w-lg mx-auto font-normal">
                            Your feedback helps other Scottish families choose with confidence and enables us to maintain our high care standards.
                        </p>
                    </ScrollReveal>

                    <div className="relative bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-[0_15px_45px_-15px_rgba(0,0,0,0.07)] overflow-hidden">
                        {/* Top lip: Brand Spectrum */}
                        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#004aad] via-[#e61937] to-[#f59e0b]" />

                        {submitted ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center py-6"
                            >
                                <div className="mx-auto h-16 w-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-5 shadow-inner">
                                    <CheckCircle2 className="h-9 w-9" />
                                </div>
                                <h3 className="font-display text-2xl font-bold text-navy-950">Thank You!</h3>
                                <p className="mt-2 text-slate-600 text-base max-w-md mx-auto">
                                    Your review has been submitted successfully and will be published upon moderation.
                                </p>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                {error && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="rounded-xl bg-red-50 border border-red-200 p-4 text-red-700 text-sm font-medium"
                                    >
                                        {error}
                                    </motion.div>
                                )}
                                <HoneypotField />

                                <div className="grid sm:grid-cols-2 gap-5">
                                    <div>
                                        <label htmlFor="reviewerName" className="block text-sm font-bold text-navy-950 mb-1.5">
                                            Your Name <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            id="reviewerName"
                                            name="reviewerName"
                                            type="text"
                                            required
                                            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-navy-950 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#004aad]/20 focus:border-[#004aad] transition-all text-sm"
                                            placeholder="Your full name"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="relationship" className="block text-sm font-bold text-navy-950 mb-1.5">
                                            Your Relationship <span className="text-red-500">*</span>
                                        </label>
                                        <select
                                            id="relationship"
                                            name="relationship"
                                            required
                                            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-navy-950 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#004aad]/20 focus:border-[#004aad] transition-all text-sm"
                                        >
                                            <option value="">Select relationship...</option>
                                            {RELATIONSHIPS.map((r) => (
                                                <option key={r} value={r}>{r}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-navy-950 mb-1.5">
                                        Your Rating <span className="text-red-500">*</span>
                                    </label>
                                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 inline-block">
                                        <StarRating rating={rating} onRate={setRating} interactive />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="title" className="block text-sm font-bold text-navy-950 mb-1.5">
                                        Review Headline
                                    </label>
                                    <input
                                        id="title"
                                        name="title"
                                        type="text"
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-navy-950 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#004aad]/20 focus:border-[#004aad] transition-all text-sm"
                                        placeholder="Summarise your experience (e.g. Caring and dependable)"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="content" className="block text-sm font-bold text-navy-950 mb-1.5">
                                        Your Review Details <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        id="content"
                                        name="content"
                                        rows={4}
                                        required
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-navy-950 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#004aad]/20 focus:border-[#004aad] transition-all text-sm resize-y"
                                        placeholder="Share your experience with Double Crown Healthcare..."
                                    />
                                </div>

                                <motion.button
                                    type="submit"
                                    disabled={submitting}
                                    whileHover={{ scale: 1.01 }}
                                    whileTap={{ scale: 0.99 }}
                                    className="w-full rounded-xl bg-gradient-to-r from-[#004aad] to-blue-600 px-7 py-4 font-bold text-white hover:from-blue-700 hover:to-blue-600 transition-all shadow-[0_10px_25px_-5px_rgba(0,74,173,0.3)] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm"
                                >
                                    {submitting ? (
                                        <>
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                            Submitting Review...
                                        </>
                                    ) : (
                                        <>
                                            <Send className="h-4 w-4" />
                                            Submit Verified Review
                                        </>
                                    )}
                                </motion.button>
                            </form>
                        )}
                    </div>
                </div>
            </section>
        </>
    );
}
