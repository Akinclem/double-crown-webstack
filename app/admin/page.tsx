"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
    Users,
    Star,
    FileText,
    Calendar,
    TrendingUp,
    BarChart3,
    ArrowRight,
    Loader2,
    LogOut,
    LayoutDashboard,
    PenSquare,
    MessageSquare,
    UserCog,
    Briefcase,
    Shield,
    History,
    AlertTriangle,
    CheckCircle2,
    MailWarning,
    UserCheck,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { csrfFetch } from "@/lib/client-csrf";

function AnimatedCount({ value }: { value: number | string }) {
    const [display, setDisplay] = useState(0);
    const isNum = typeof value === "number";
    const ref = useRef(false);

    useEffect(() => {
        if (!isNum || ref.current) return;
        ref.current = true;
        const target = value as number;
        const duration = 900;
        const start = performance.now();
        const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }, [value, isNum]);

    if (!isNum) return <>{value}</>;
    return <>{display}</>;
}

interface Stats {
    applications: {
        total: number;
        new: number;
        shortlisted: number;
        interviewBooked: number;
        offered: number;
    };
    staff?: {
        total: number;
        onboarding: number;
        active: number;
    };
    interviews?: {
        availableSlots: number;
    };
    references?: {
        pending: number;
    };
    reviews: {
        total: number;
        approved: number;
        pending?: number;
        approvalRate: number;
        averageRating: number;
        ratingDistribution: { rating: number; count: number }[];
    };
    messages: {
        total: number;
        new: number;
    };
    blog?: {
        total: number;
        published: number;
        drafts: number;
    };
    careers?: {
        total: number;
        active: number;
    };
    emailOutbox?: {
        pending: number;
        failed: number;
    };
    recentAudit?: Array<{
        id: string;
        userName: string;
        userRole: string;
        action: string;
        entityType: string;
        createdAt: string;
    }>;
}

export default function AdminPage() {
    const router = useRouter();
    const [stats, setStats] = useState<Stats | null>(null);
    const [user, setUser] = useState<{ id: string; role: string; name: string } | null>(null);
    const [loading, setLoading] = useState(true);

    async function handleLogout() {
        await csrfFetch("/api/auth/logout", { method: "POST" });
        router.push("/admin/login");
    }

    useEffect(() => {
        Promise.all([
            fetch("/api/admin/stats", { cache: "no-store" }).then((r) => r.json()),
            fetch("/api/auth/check", { cache: "no-store" }).then((r) => r.json()),
        ])
            .then(([statsData, authData]) => {
                setStats(statsData);
                if (authData?.user) setUser(authData.user);
            })
            .catch(() => {})
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-navy-950 via-navy-900 to-CareBusiness-900">
                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-CareBusiness-500 to-CareBusiness-600 flex items-center justify-center shadow-lg">
                    <LayoutDashboard className="h-7 w-7 text-white" />
                </div>
                <Loader2 className="h-7 w-7 animate-spin text-CareBusiness-400" />
                <p className="text-navy-300 text-sm">Loading Double Crown Operations Portal…</p>
            </div>
        );
    }

    if (!stats || "error" in stats || !stats.applications) {
        return (
            <div className="min-h-screen flex items-center justify-center text-navy-500 flex-col gap-4 px-4 text-center">
                <p>
                    Failed to load dashboard data:{" "}
                    {stats && "error" in stats ? String(stats.error) : "Unknown error"}
                </p>
                <button
                    onClick={() => window.location.reload()}
                    className="px-4 py-2 bg-CareBusiness-600 text-white rounded-lg cursor-pointer"
                >
                    Try Again
                </button>
            </div>
        );
    }

    const maxRatingCount = Math.max(
        ...stats.reviews.ratingDistribution.map((d) => d.count),
        1
    );

    const kpiCards = [
        {
            label: "Total Applications",
            value: stats.applications.total,
            sub: `${stats.applications.new} new · ${stats.applications.shortlisted} shortlisted`,
            icon: FileText,
            gradient: "from-CareBusiness-500 to-CareBusiness-600",
            href: "/admin/applications",
        },
        {
            label: "Interviews & Slots",
            value: stats.applications.interviewBooked,
            sub: `${stats.interviews?.availableSlots ?? 0} open slots available`,
            icon: Calendar,
            gradient: "from-sunset-500 to-gold-500",
            href: "/admin/applications",
        },
        {
            label: "Care Staff HR",
            value: stats.staff?.total ?? 0,
            sub: `${stats.staff?.active ?? 0} active · ${stats.staff?.onboarding ?? 0} onboarding`,
            icon: UserCheck,
            gradient: "from-blue-600 to-indigo-700",
            href: "/admin/staff",
        },
        {
            label: "Enquiries & Inbox",
            value: stats.messages?.total ?? 0,
            sub: `${stats.messages?.new ?? 0} unread enquiries`,
            icon: MessageSquare,
            gradient: "from-sky-500 to-blue-600",
            href: "/admin/messages",
        },
        {
            label: "Review Rating",
            value: stats.reviews.averageRating > 0 ? `${stats.reviews.averageRating}/5` : "N/A",
            sub: `${stats.reviews.approved} approved · ${stats.reviews.pending ?? 0} pending`,
            icon: Star,
            gradient: "from-gold-400 to-sunset-500",
            href: "/admin/reviews",
        },
        {
            label: "Content & Vacancies",
            value: stats.careers?.active ?? 0,
            sub: `active roles · ${stats.blog?.published ?? 0} blog posts`,
            icon: Briefcase,
            gradient: "from-emerald-500 to-teal-600",
            href: "/admin/careers",
        },
    ];

    const actionItems: Array<{
        title: string;
        detail: string;
        href: string;
        tone: "amber" | "red" | "blue";
    }> = [];

    if (stats.applications.new > 0) {
        actionItems.push({
            title: `${stats.applications.new} New Job Application${stats.applications.new === 1 ? "" : "s"}`,
            detail: "Awaiting ATS screening review and shortlisting.",
            href: "/admin/applications",
            tone: "blue",
        });
    }
    if ((stats.messages?.new ?? 0) > 0) {
        actionItems.push({
            title: `${stats.messages.new} Unread Care Enquir${stats.messages.new === 1 ? "y" : "ies"}`,
            detail: "Families or care partners awaiting response.",
            href: "/admin/messages",
            tone: "amber",
        });
    }
    if ((stats.reviews.pending ?? 0) > 0) {
        actionItems.push({
            title: `${stats.reviews.pending} Pending Client Review${stats.reviews.pending === 1 ? "" : "s"}`,
            detail: "Requires moderation before publishing.",
            href: "/admin/reviews",
            tone: "amber",
        });
    }
    if ((stats.references?.pending ?? 0) > 0) {
        actionItems.push({
            title: `${stats.references?.pending} Outstanding Reference Request${stats.references?.pending === 1 ? "" : "s"}`,
            detail: "Pending referee completion in recruitment pipeline.",
            href: "/admin/applications",
            tone: "blue",
        });
    }
    if ((stats.emailOutbox?.failed ?? 0) > 0) {
        actionItems.push({
            title: `${stats.emailOutbox?.failed} Failed Outbox Email${stats.emailOutbox?.failed === 1 ? "" : "s"}`,
            detail: "Check Resend domain verification or retry email outbox.",
            href: "/admin/audit",
            tone: "red",
        });
    }

    const moduleCards = [
        {
            href: "/admin/applications",
            label: "Manage Applications",
            sub: "ATS screening, interviews, references & job offers",
            badge: stats.applications.new > 0 ? `${stats.applications.new} new` : `${stats.applications.total} total`,
            icon: FileText,
            gradient: "from-CareBusiness-500 to-CareBusiness-600",
            roles: ["SUPER_ADMIN", "SERVICE_MANAGER", "DEPUTY_MANAGER", "CARE_COORDINATOR"],
        },
        {
            href: "/admin/staff",
            label: "Care Staff HR Directory",
            sub: "Converted staff onboarding, PVG/SSSC & compliance",
            badge: `${stats.staff?.total ?? 0} staff`,
            icon: Users,
            gradient: "from-blue-600 to-indigo-700",
            roles: ["SUPER_ADMIN", "SERVICE_MANAGER", "DEPUTY_MANAGER", "CARE_COORDINATOR"],
        },
        {
            href: "/admin/messages",
            label: "Message & Assessment Inbox",
            sub: "Free care assessments & contact enquiries",
            badge: (stats.messages?.new ?? 0) > 0 ? `${stats.messages.new} unread` : `${stats.messages?.total ?? 0} total`,
            icon: MessageSquare,
            gradient: "from-sky-500 to-blue-600",
            roles: ["SUPER_ADMIN", "SERVICE_MANAGER", "DEPUTY_MANAGER", "CARE_COORDINATOR"],
        },
        {
            href: "/admin/reviews",
            label: "Manage Reviews",
            sub: "Approve, feature, and reply to client feedback",
            badge: (stats.reviews.pending ?? 0) > 0 ? `${stats.reviews.pending} pending` : `${stats.reviews.approved} live`,
            icon: Star,
            gradient: "from-gold-400 to-sunset-500",
            roles: ["SUPER_ADMIN", "SERVICE_MANAGER", "DEPUTY_MANAGER", "CARE_COORDINATOR", "QA_MANAGER"],
        },
        {
            href: "/admin/blog",
            label: "Blog Management",
            sub: "Create, edit, and publish care advice articles",
            badge: `${stats.blog?.published ?? 0} published`,
            icon: PenSquare,
            gradient: "from-CareBusiness-400 to-CareBusiness-600",
            roles: ["SUPER_ADMIN", "SERVICE_MANAGER", "DEPUTY_MANAGER", "QA_MANAGER"],
        },
        {
            href: "/admin/careers",
            label: "Manage Careers",
            sub: "Publish Scottish care vacancies & requirements",
            badge: `${stats.careers?.active ?? 0} active`,
            icon: Briefcase,
            gradient: "from-care-500 to-care-600",
            roles: ["SUPER_ADMIN"],
        },
        {
            href: "/admin/users",
            label: "Admin Portal Accounts",
            sub: "Create & manage @dccare.uk RBAC login access",
            badge: "RBAC",
            icon: UserCog,
            gradient: "from-purple-500 to-purple-700",
            roles: ["SUPER_ADMIN"],
        },
        {
            href: "/admin/audit",
            label: "Audit Log",
            sub: "Immutable security & recruitment audit trail",
            badge: "Compliance",
            icon: History,
            gradient: "from-slate-600 to-slate-700",
            roles: ["SUPER_ADMIN"],
        },
        {
            href: "/admin/privacy",
            label: "GDPR & Data Privacy",
            sub: "DSAR data export, retention & candidate erasure",
            badge: "UK GDPR",
            icon: Shield,
            gradient: "from-emerald-600 to-teal-700",
            roles: ["SUPER_ADMIN"],
        },
    ].filter((link) => !user || link.roles.includes(user.role));

    return (
        <>
            <section className="page-header relative overflow-hidden">
                <div className="absolute inset-0 gradient-mesh pointer-events-none" />
                <div className="absolute -top-20 right-0 w-[600px] h-[600px] bg-CareBusiness-500/10 rounded-full blur-3xl animate-pulse-soft pointer-events-none" />
                <div className="absolute bottom-0 left-10 w-[400px] h-[400px] bg-care-500/8 rounded-full blur-3xl pointer-events-none" />
                <div className="relative mx-auto max-w-site px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-sm text-CareBusiness-300 backdrop-blur-sm mb-4">
                                <LayoutDashboard className="h-4 w-4" />
                                Operations &amp; Recruitment Command Centre
                            </div>
                            <h1 className="font-display text-3xl sm:text-5xl font-bold text-white">
                                Welcome,{" "}
                                <span className="bg-gradient-to-r from-CareBusiness-300 via-care-400 to-gold-300 bg-clip-text text-transparent">
                                    {user?.name || "Admin"}
                                </span>
                            </h1>
                            <p className="mt-3 text-base sm:text-lg text-navy-200">
                                Access Level:{" "}
                                <span className="font-semibold text-CareBusiness-300">
                                    {user?.role?.replace(/_/g, " ")}
                                </span>
                            </p>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="clay-btn self-start sm:self-auto inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-bold text-slate-800 hover:text-[#e61937] transition-all cursor-pointer"
                        >
                            <LogOut className="h-4 w-4" />
                            Logout
                        </button>
                    </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
                    <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                        <path d="M0 40L1440 40L1440 20C1440 20 1200 0 720 0C240 0 0 20 0 20L0 40Z" fill="white" />
                    </svg>
                </div>
            </section>

            <section className="bg-white py-10 sm:py-14">
                <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8 space-y-10">
                    {/* 6 Balanced KPI Stat Cards */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {kpiCards.map((stat, i) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 18 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: i * 0.05 }}
                            >
                                <Link
                                    href={stat.href}
                                    className="block rounded-2xl border border-slate-200 bg-white p-6 hover:shadow-xl hover:-translate-y-1 hover:border-CareBusiness-200 transition-all duration-300 group"
                                >
                                    <div className="flex items-center justify-between mb-3">
                                        <div
                                            className={`h-10 w-10 rounded-xl bg-gradient-to-br ${stat.gradient} text-white flex items-center justify-center shadow-md`}
                                        >
                                            <stat.icon className="h-5 w-5" />
                                        </div>
                                        <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-CareBusiness-600 group-hover:translate-x-1 transition-all" />
                                    </div>
                                    <p className="text-3xl font-bold text-navy-900">
                                        <AnimatedCount value={stat.value} />
                                    </p>
                                    <p className="text-sm font-semibold text-navy-700 mt-1">{stat.label}</p>
                                    <p className="text-xs text-navy-400 mt-0.5">{stat.sub}</p>
                                </Link>
                            </motion.div>
                        ))}
                    </div>

                    {/* Workflow Action Queue */}
                    <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
                        <div className="flex items-center justify-between gap-4 mb-4">
                            <div className="flex items-center gap-2.5">
                                {actionItems.length > 0 ? (
                                    <AlertTriangle className="h-5 w-5 text-amber-500" />
                                ) : (
                                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                                )}
                                <h2 className="font-display text-lg font-bold text-navy-900">
                                    Workflow Action Queue
                                </h2>
                            </div>
                            <span className="text-xs font-semibold text-navy-500">
                                {actionItems.length === 0
                                    ? "All queues clear"
                                    : `${actionItems.length} item${actionItems.length === 1 ? "" : "s"} needing attention`}
                            </span>
                        </div>

                        {actionItems.length === 0 ? (
                            <p className="text-sm text-navy-500">
                                No pending applications, unread enquiries, unapproved reviews, or failed emails right now.
                            </p>
                        ) : (
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                {actionItems.map((item) => (
                                    <Link
                                        key={item.title}
                                        href={item.href}
                                        className={`flex items-start justify-between gap-3 rounded-xl border p-4 bg-white hover:shadow-md transition ${
                                            item.tone === "red"
                                                ? "border-red-200 hover:border-red-300"
                                                : item.tone === "amber"
                                                  ? "border-amber-200 hover:border-amber-300"
                                                  : "border-blue-200 hover:border-blue-300"
                                        }`}
                                    >
                                        <div>
                                            <p className="text-sm font-bold text-navy-900">{item.title}</p>
                                            <p className="text-xs text-navy-500 mt-0.5">{item.detail}</p>
                                        </div>
                                        {item.tone === "red" ? (
                                            <MailWarning className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                                        ) : (
                                            <ArrowRight className="h-4 w-4 text-navy-400 shrink-0 mt-0.5" />
                                        )}
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* All RBAC-Filtered Portal Modules */}
                    <div>
                        <h2 className="font-display text-xl font-bold text-navy-900 mb-4">
                            Portal Modules &amp; Workflows
                        </h2>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                            {moduleCards.map((link) => (
                                <button
                                    key={link.href}
                                    onClick={() => router.push(link.href)}
                                    className="w-full flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 hover:shadow-xl hover:-translate-y-1 hover:border-CareBusiness-300 transition-all duration-300 group text-left cursor-pointer"
                                >
                                    <div className="flex items-center gap-4 min-w-0">
                                        <div
                                            className={`h-12 w-12 shrink-0 rounded-xl bg-gradient-to-br ${link.gradient} text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}
                                        >
                                            <link.icon className="h-6 w-6" />
                                        </div>
                                        <div className="min-w-0">
                                            <div className="flex items-center gap-2">
                                                <h3 className="font-display text-base font-bold text-navy-900 truncate">
                                                    {link.label}
                                                </h3>
                                                <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-navy-600">
                                                    {link.badge}
                                                </span>
                                            </div>
                                            <p className="text-xs text-navy-500 mt-0.5 line-clamp-2">{link.sub}</p>
                                        </div>
                                    </div>
                                    <ArrowRight className="h-5 w-5 shrink-0 text-navy-300 group-hover:text-CareBusiness-500 group-hover:translate-x-1 transition-all ml-2" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Review Analytics */}
                    <div className="grid lg:grid-cols-2 gap-8">
                        <div className="rounded-2xl border border-slate-200 p-8 hover:shadow-lg transition-all duration-300">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-care-500 to-care-600 text-white flex items-center justify-center">
                                    <TrendingUp className="h-5 w-5" />
                                </div>
                                <h3 className="font-display text-xl font-bold text-navy-900">
                                    Customer Approval Rate
                                </h3>
                            </div>

                            <div className="flex items-center gap-8">
                                <div className="relative h-36 w-36 shrink-0">
                                    <svg className="h-36 w-36 -rotate-90" viewBox="0 0 120 120">
                                        <circle
                                            cx="60"
                                            cy="60"
                                            r="52"
                                            fill="none"
                                            stroke="#e5e7eb"
                                            strokeWidth="12"
                                        />
                                        <circle
                                            cx="60"
                                            cy="60"
                                            r="52"
                                            fill="none"
                                            stroke="url(#gaugeGrad)"
                                            strokeWidth="12"
                                            strokeLinecap="round"
                                            strokeDasharray={`${(stats.reviews.approvalRate / 100) * 327} 327`}
                                        />
                                        <defs>
                                            <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                                <stop offset="0%" stopColor="#0ea5e9" />
                                                <stop offset="100%" stopColor="#22c55e" />
                                            </linearGradient>
                                        </defs>
                                    </svg>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                                        <span className="text-3xl font-bold text-navy-900">
                                            {stats.reviews.approvalRate}%
                                        </span>
                                        <span className="text-xs text-navy-500">Approved</span>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <p className="text-sm text-navy-600">
                                        <span className="font-bold text-navy-900">{stats.reviews.approved}</span> of{" "}
                                        <span className="font-bold text-navy-900">{stats.reviews.total}</span> reviews approved
                                    </p>
                                    <p className="text-sm text-navy-600">
                                        Average rating:{" "}
                                        <span className="font-bold text-navy-900">
                                            {stats.reviews.averageRating || "N/A"}
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-slate-200 p-8 hover:shadow-lg transition-all duration-300">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-gold-400 to-sunset-500 text-white flex items-center justify-center">
                                    <BarChart3 className="h-5 w-5" />
                                </div>
                                <h3 className="font-display text-xl font-bold text-navy-900">
                                    Rating Distribution
                                </h3>
                            </div>
                            <div className="space-y-3">
                                {stats.reviews.ratingDistribution
                                    .slice()
                                    .reverse()
                                    .map((d) => (
                                        <div key={d.rating} className="flex items-center gap-3">
                                            <div className="flex items-center gap-1 w-20 shrink-0">
                                                <span className="text-sm font-semibold text-navy-700">{d.rating}</span>
                                                <Star className="h-3.5 w-3.5 text-gold-400 fill-gold-400" />
                                            </div>
                                            <div className="flex-1 h-5 bg-slate-100 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-gradient-to-r from-gold-400 to-sunset-500 rounded-full transition-all duration-500"
                                                    style={{
                                                        width: `${maxRatingCount > 0 ? (d.count / maxRatingCount) * 100 : 0}%`,
                                                    }}
                                                />
                                            </div>
                                            <span className="text-sm font-medium text-navy-500 w-8 text-right">
                                                {d.count}
                                            </span>
                                        </div>
                                    ))}
                            </div>
                        </div>
                    </div>

                    {/* Recent Audit Activity (SUPER_ADMIN only) */}
                    {user?.role === "SUPER_ADMIN" && (
                        <div className="rounded-2xl border border-slate-200 p-6">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-2.5">
                                    <History className="h-5 w-5 text-navy-700" />
                                    <h3 className="font-display text-lg font-bold text-navy-900">
                                        Recent Security &amp; Portal Activity
                                    </h3>
                                </div>
                                <Link
                                    href="/admin/audit"
                                    className="text-xs font-semibold text-CareBusiness-600 hover:text-CareBusiness-700 inline-flex items-center gap-1"
                                >
                                    View Full Audit Log <ArrowRight className="h-3.5 w-3.5" />
                                </Link>
                            </div>
                            {!stats.recentAudit || stats.recentAudit.length === 0 ? (
                                <p className="text-sm text-navy-500">
                                    No audit events recorded yet. Logins and workflow actions will appear here.
                                </p>
                            ) : (
                                <div className="divide-y divide-slate-100">
                                    {stats.recentAudit.map((entry) => (
                                        <div
                                            key={entry.id}
                                            className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-sm"
                                        >
                                            <div className="flex items-center gap-2">
                                                <span className="font-semibold text-navy-900">{entry.userName}</span>
                                                <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-navy-600">
                                                    {entry.action}
                                                </span>
                                                <span className="text-xs text-navy-400">{entry.entityType}</span>
                                            </div>
                                            <span className="text-xs text-navy-400">
                                                {new Date(entry.createdAt).toLocaleString("en-GB")}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
