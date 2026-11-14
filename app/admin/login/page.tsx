"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Lock, Loader2, AlertCircle, Eye, EyeOff, Mail, ArrowLeft, ShieldCheck } from "lucide-react";

function getSafeNextPath(nextParam: string | null): string {
    if (!nextParam) return "/admin";
    if (nextParam.startsWith("/admin") && !nextParam.startsWith("//")) {
        return nextParam;
    }
    return "/admin";
}

function AdminLoginForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const nextPath = getSafeNextPath(searchParams.get("next"));

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [checkingSession, setCheckingSession] = useState(true);

    useEffect(() => {
        let active = true;
        fetch("/api/auth/check", { cache: "no-store" })
            .then((res) => (res.ok ? res.json() : null))
            .then((data) => {
                if (!active) return;
                if (data?.authenticated && data?.user) {
                    router.replace(nextPath);
                    return;
                }
                setCheckingSession(false);
            })
            .catch(() => {
                if (active) setCheckingSession(false);
            });
        return () => {
            active = false;
        };
    }, [nextPath, router]);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: email.trim().toLowerCase(), password }),
            });

            if (res.ok) {
                router.replace(nextPath);
                router.refresh();
            } else {
                const data = await res.json().catch(() => ({}));
                setError(data.error || "Invalid email or password.");
            }
        } catch {
            setError("Unable to reach the authentication server. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    if (checkingSession) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950 px-4">
                <Loader2 className="h-7 w-7 animate-spin text-CareBusiness-400" />
                <p className="text-sm text-navy-200">Checking active portal session…</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-navy-950 via-navy-900 to-CareBusiness-950 px-4 py-12 relative overflow-hidden">
            {/* Atmospheric blur blobs */}
            <div className="absolute inset-0 gradient-mesh pointer-events-none" />
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-CareBusiness-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-care-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none dot-grid" aria-hidden="true" />

            <div className="w-full max-w-md relative z-10">
                <div className="mb-5 flex items-center justify-between">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-200 hover:text-white transition"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Double Crown Website
                    </Link>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-medium text-navy-100">
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                        RBAC Secured
                    </span>
                </div>

                <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 p-8">
                    <div className="text-center mb-7">
                        <div className="mx-auto mb-4 flex justify-center">
                            <Image
                                src="/images/logo.png"
                                alt="Double Crown Healthcare Limited"
                                width={160}
                                height={69}
                                priority
                                className="h-12 w-auto object-contain"
                            />
                        </div>
                        <h1 className="font-display text-2xl font-bold text-navy-900">
                            Admin &amp; Operations Portal
                        </h1>
                        <p className="mt-1.5 text-sm text-navy-500">
                            Sign in with your authorised <span className="font-medium text-navy-700">@dccare.uk</span> account.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {error && (
                            <div
                                role="alert"
                                className="flex items-center gap-2 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700"
                            >
                                <AlertCircle className="h-4 w-4 shrink-0" />
                                <span>{error}</span>
                            </div>
                        )}

                        <div>
                            <label
                                htmlFor="email"
                                className="block text-sm font-semibold text-navy-700 mb-1.5"
                            >
                                Work Email Address
                            </label>
                            <div className="relative">
                                <input
                                    id="email"
                                    type="email"
                                    autoComplete="username"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    autoFocus
                                    className="w-full rounded-xl border border-navy-200 pl-11 pr-4 py-3 text-navy-900 placeholder:text-navy-400 focus:border-CareBusiness-500 focus:ring-2 focus:ring-CareBusiness-500/20 outline-none transition"
                                    placeholder="clement.akinnubi@dccare.uk"
                                />
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-navy-400">
                                    <Mail className="h-5 w-5" />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="password"
                                className="block text-sm font-semibold text-navy-700 mb-1.5"
                            >
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    autoComplete="current-password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    className="w-full rounded-xl border border-navy-200 pl-4 pr-12 py-3 text-navy-900 placeholder:text-navy-400 focus:border-CareBusiness-500 focus:ring-2 focus:ring-CareBusiness-500/20 outline-none transition"
                                    placeholder="Enter portal password"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 px-3 flex items-center text-navy-400 hover:text-navy-600 transition"
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-shimmer w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-CareBusiness-600 to-CareBusiness-700 px-6 py-3.5 font-semibold text-white hover:from-CareBusiness-700 hover:to-CareBusiness-800 hover:-translate-y-0.5 transition-all shadow-md shadow-CareBusiness-600/25 hover:shadow-lg hover:shadow-CareBusiness-600/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:translate-y-0 cursor-pointer"
                        >
                            {loading ? (
                                <Loader2 className="h-5 w-5 animate-spin" />
                            ) : (
                                <Lock className="h-5 w-5" />
                            )}
                            {loading ? "Signing in..." : "Sign In to Portal"}
                        </button>
                    </form>

                    <div className="mt-6 pt-5 border-t border-slate-100 text-center text-xs text-navy-400">
                        Protected by HMAC session signing, CSRF validation &amp; rate limiting.
                        <br />
                        All login attempts are recorded in the Audit Log.
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function AdminLoginPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen flex items-center justify-center bg-navy-950">
                    <Loader2 className="h-7 w-7 animate-spin text-CareBusiness-400" />
                </div>
            }
        >
            <AdminLoginForm />
        </Suspense>
    );
}
