"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard,
    FileText,
    Users,
    MessageSquare,
    Star,
    PenSquare,
    Briefcase,
    UserCog,
    Shield,
    History,
    LogOut,
} from "lucide-react";
import { csrfFetch } from "@/lib/client-csrf";

interface PortalUser {
    id: string;
    name: string;
    role: string;
}

const NAV_ITEMS = [
    {
        href: "/admin",
        label: "Overview",
        icon: LayoutDashboard,
        roles: ["SUPER_ADMIN", "SERVICE_MANAGER", "DEPUTY_MANAGER", "CARE_COORDINATOR", "QA_MANAGER"],
        exact: true,
    },
    {
        href: "/admin/applications",
        label: "Applications",
        icon: FileText,
        roles: ["SUPER_ADMIN", "SERVICE_MANAGER", "DEPUTY_MANAGER", "CARE_COORDINATOR"],
    },
    {
        href: "/admin/staff",
        label: "Staff HR",
        icon: Users,
        roles: ["SUPER_ADMIN", "SERVICE_MANAGER", "DEPUTY_MANAGER", "CARE_COORDINATOR"],
    },
    {
        href: "/admin/messages",
        label: "Messages",
        icon: MessageSquare,
        roles: ["SUPER_ADMIN", "SERVICE_MANAGER", "DEPUTY_MANAGER", "CARE_COORDINATOR"],
    },
    {
        href: "/admin/reviews",
        label: "Reviews",
        icon: Star,
        roles: ["SUPER_ADMIN", "SERVICE_MANAGER", "DEPUTY_MANAGER", "CARE_COORDINATOR", "QA_MANAGER"],
    },
    {
        href: "/admin/blog",
        label: "Blog",
        icon: PenSquare,
        roles: ["SUPER_ADMIN", "SERVICE_MANAGER", "DEPUTY_MANAGER", "QA_MANAGER"],
    },
    {
        href: "/admin/careers",
        label: "Careers",
        icon: Briefcase,
        roles: ["SUPER_ADMIN"],
    },
    {
        href: "/admin/users",
        label: "Users",
        icon: UserCog,
        roles: ["SUPER_ADMIN"],
    },
    {
        href: "/admin/audit",
        label: "Audit",
        icon: History,
        roles: ["SUPER_ADMIN"],
    },
    {
        href: "/admin/privacy",
        label: "GDPR",
        icon: Shield,
        roles: ["SUPER_ADMIN"],
    },
];

export default function AdminSubNav() {
    const pathname = usePathname();
    const router = useRouter();
    const [user, setUser] = useState<PortalUser | null>(null);
    const [loggingOut, setLoggingOut] = useState(false);

    useEffect(() => {
        if (pathname === "/admin/login") return;
        let active = true;
        fetch("/api/auth/check", { cache: "no-store" })
            .then((r) => (r.ok ? r.json() : null))
            .then((data) => {
                if (active && data?.user) setUser(data.user);
            })
            .catch(() => {});
        return () => {
            active = false;
        };
    }, [pathname]);

    if (pathname === "/admin/login") {
        return null;
    }

    async function handleLogout() {
        setLoggingOut(true);
        try {
            await csrfFetch("/api/auth/logout", { method: "POST" });
        } finally {
            router.replace("/admin/login");
            router.refresh();
        }
    }

    const visibleItems = NAV_ITEMS.filter((item) => !user || item.roles.includes(user.role));

    return (
        <div className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-xs">
            <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between gap-3 py-2.5">
                    <nav
                        aria-label="Admin Portal Navigation"
                        className="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5"
                    >
                        {visibleItems.map((item) => {
                            const isActive = item.exact
                                ? pathname === item.href
                                : pathname === item.href || pathname.startsWith(`${item.href}/`);
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs sm:text-sm font-semibold transition-all ${
                                        isActive
                                            ? "bg-navy-900 text-white shadow-xs"
                                            : "text-navy-600 hover:bg-slate-100 hover:text-navy-900"
                                    }`}
                                >
                                    <Icon className="h-3.5 w-3.5 shrink-0" />
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="flex items-center gap-3 shrink-0">
                        {user && (
                            <div className="hidden md:flex items-center gap-2 text-xs text-navy-600 bg-slate-100 px-3 py-1.5 rounded-lg">
                                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                                <span className="font-semibold text-navy-900 max-w-[160px] truncate">
                                    {user.name}
                                </span>
                                <span className="text-[11px] font-bold uppercase tracking-wide text-CareBusiness-700 bg-CareBusiness-50 px-1.5 py-0.5 rounded">
                                    {user.role.replace(/_/g, " ")}
                                </span>
                            </div>
                        )}
                        <button
                            type="button"
                            onClick={handleLogout}
                            disabled={loggingOut}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-navy-700 hover:border-red-200 hover:bg-red-50 hover:text-red-700 transition cursor-pointer disabled:opacity-50"
                        >
                            <LogOut className="h-3.5 w-3.5" />
                            <span className="hidden sm:inline">{loggingOut ? "Signing out…" : "Sign Out"}</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

