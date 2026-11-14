import { NextRequest, NextResponse } from "next/server";

const PUBLIC_MUTATIONS = new Set([
    "POST /api/auth/login", "POST /api/applications", "POST /api/reviews",
    "POST /api/contact", "POST /api/free-assessment", "POST /api/references/submit", "POST /api/chat",
]);
const PUBLIC_READS = new Set([
    "GET /api/reviews", "GET /api/blog", "GET /api/references/submit",
    "GET /api/auth/csrf", "GET /api/auth/check",
]);
const MUTATIONS = new Set(["POST", "PATCH", "PUT", "DELETE"]);

const FINGERPRINT_HEADERS = [
    "x-powered-by",
    "server",
    "x-aspnet-version",
    "x-aspnetmvc-version",
    "x-runtime",
    "via",
];

function hardenResponse(res: NextResponse): NextResponse {
    for (const h of FINGERPRINT_HEADERS) {
        res.headers.delete(h);
    }
    res.headers.set("X-Content-Type-Options", "nosniff");
    res.headers.set("X-Frame-Options", "DENY");
    res.headers.set("X-DNS-Prefetch-Control", "off");
    res.headers.set("X-Download-Options", "noopen");
    res.headers.set("X-Permitted-Cross-Domain-Policies", "none");
    res.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    res.headers.set("Cross-Origin-Opener-Policy", "same-origin");
    res.headers.set("Cross-Origin-Resource-Policy", "same-origin");
    return res;
}

function isSuspiciousPath(pathname: string, rawUrl: string): boolean {
    const lowerPath = pathname.toLowerCase();
    const lowerRaw = rawUrl.toLowerCase();
    if (
        lowerRaw.includes("%00") ||
        lowerRaw.includes("%2e%2e") ||
        lowerRaw.includes("%5c") ||
        lowerPath.includes("..") ||
        lowerPath.includes("\\")
    ) {
        return true;
    }
    if (
        lowerPath.startsWith("/.env") ||
        lowerPath.startsWith("/.git") ||
        lowerPath.startsWith("/wp-admin") ||
        lowerPath.startsWith("/wp-login") ||
        lowerPath.startsWith("/phpinfo") ||
        lowerPath.endsWith(".php") ||
        lowerPath.endsWith(".asp") ||
        lowerPath.endsWith(".aspx")
    ) {
        return true;
    }
    return false;
}

function sameOrigin(req: NextRequest): boolean {
    const secFetchSite = req.headers.get("sec-fetch-site");
    if (secFetchSite && secFetchSite.toLowerCase() === "cross-site") {
        return false;
    }
    const origin = req.headers.get("origin") || req.headers.get("referer");
    if (!origin) return true;
    try {
        const originUrl = new URL(origin);
        const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
        if (host) {
            const cleanHost = host.split(":")[0].replace(/^www\./, "");
            const cleanOriginHost = originUrl.hostname.replace(/^www\./, "");
            if (cleanOriginHost === cleanHost) return true;
        }
        if (process.env.NEXT_PUBLIC_BASE_URL) {
            try {
                const baseUrl = new URL(process.env.NEXT_PUBLIC_BASE_URL);
                if (originUrl.hostname.replace(/^www\./, "") === baseUrl.hostname.replace(/^www\./, "")) return true;
            } catch {}
        }
        return originUrl.hostname.replace(/^www\./, "") === req.nextUrl.hostname.replace(/^www\./, "");
    } catch {
        return false;
    }
}

function isPublicMutation(method: string, pathname: string): boolean {
    const key = `${method} ${pathname}`;
    if (PUBLIC_MUTATIONS.has(key)) return true;
    if (method === "POST" && (
        pathname.startsWith("/api/candidate/offer/") ||
        pathname.startsWith("/api/candidate/interviews") ||
        pathname.startsWith("/api/reference/")
    )) {
        return true;
    }
    return false;
}

export async function middleware(req: NextRequest) {
    const pathname = req.nextUrl.pathname;

    if (isSuspiciousPath(pathname, req.url)) {
        return hardenResponse(new NextResponse(null, { status: 404 }));
    }

    if (pathname.startsWith("/uploads/cvs/")) {
        return hardenResponse(new NextResponse(null, { status: 404 }));
    }

    if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
        if (!req.cookies.get("admin_session")?.value) {
            const loginUrl = new URL("/admin/login", req.url);
            if (pathname !== "/admin") {
                loginUrl.searchParams.set("next", `${pathname}${req.nextUrl.search}`);
            }
            return hardenResponse(NextResponse.redirect(loginUrl));
        }
        return hardenResponse(NextResponse.next());
    }

    if (isPublicMutation(req.method, pathname)) {
        if (!sameOrigin(req)) {
            return hardenResponse(NextResponse.json({ error: "Invalid request origin" }, { status: 403 }));
        }
        return hardenResponse(NextResponse.next());
    }

    if (
        PUBLIC_READS.has(`${req.method} ${pathname}`) ||
        pathname.startsWith("/api/candidate/offer/") ||
        pathname.startsWith("/api/reference/") ||
        pathname.startsWith("/api/cron/")
    ) {
        return hardenResponse(NextResponse.next());
    }

    if (pathname.startsWith("/api/") && MUTATIONS.has(req.method)) {
        if (!sameOrigin(req)) {
            return hardenResponse(NextResponse.json({ error: "Invalid request origin" }, { status: 403 }));
        }
        const csrfHeader = req.headers.get("x-csrf-token");
        const csrfCookie = req.cookies.get("csrf_token")?.value;
        if (!csrfHeader || !csrfCookie || csrfHeader.length !== csrfCookie.length || csrfHeader !== csrfCookie) {
            return hardenResponse(NextResponse.json({ error: "Invalid CSRF token" }, { status: 403 }));
        }
    }

    return hardenResponse(NextResponse.next());
}

export const config = {
    matcher: [
        "/((?!_next/static|_next/image|favicon.ico|robots\\.txt|sitemap\\.xml|manifest\\.json|llms\\.txt|llms-full\\.txt|images/|.*\\.(?:jpg|jpeg|png|gif|webp|svg|ico|woff2?|ttf|css|js|map)$).*)",
    ],
};
