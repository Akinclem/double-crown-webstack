import { prisma } from "@/lib/prisma";

export interface PublicJobListing {
    id: string;
    title: string;
    slug: string;
    type: string;
    location: string;
    description: string;
    active: boolean;
    requiresSSSC: boolean;
    preferredQualifications: string | null;
    createdAt: string;
    updatedAt: string;
}

const FALLBACK_JOB_LISTINGS: PublicJobListing[] = [
    {
        id: "fallback-care-assistant",
        title: "Care Assistant",
        slug: "care-assistant",
        type: "Full-time",
        location: "Glasgow",
        description: "Support people in their own homes with compassionate, person-centred care.",
        active: true,
        requiresSSSC: true,
        preferredQualifications: "SVQ 2 Health and Social Care",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    },
    {
        id: "fallback-senior-carer",
        title: "Senior Carer",
        slug: "senior-carer",
        type: "Full-time",
        location: "Glasgow",
        description: "Lead care visits, mentor colleagues, and provide high-quality support to clients.",
        active: true,
        requiresSSSC: false,
        preferredQualifications: "SVQ 3 Health and Social Care",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    },
];

let cachedJobListings: { data: PublicJobListing[]; expiresAt: number } | null = null;

export async function getPublicJobListings(options?: {
    timeoutMs?: number;
    fetcher?: () => Promise<unknown[]>;
}): Promise<PublicJobListing[]> {
    const useCache = !options?.fetcher && !options?.timeoutMs;
    if (useCache && cachedJobListings && Date.now() < cachedJobListings.expiresAt) {
        return cachedJobListings.data;
    }

    const timeoutMs = options?.timeoutMs ?? 1200;

    const fetcher = options?.fetcher ?? (async () => {
        const dbJobs = await prisma.jobListing.findMany({
            where: { active: true },
            orderBy: { createdAt: "desc" },
        });

        return dbJobs.map((job) => ({
            ...job,
            createdAt: job.createdAt.toISOString(),
            updatedAt: job.updatedAt.toISOString(),
        }));
    });

    try {
        const result = await Promise.race([
            fetcher(),
            new Promise<never>((_, reject) => setTimeout(() => reject(new Error("timeout")), timeoutMs)),
        ]);

        if (Array.isArray(result) && result.length > 0) {
            const listings = result as PublicJobListing[];
            if (useCache) {
                cachedJobListings = { data: listings, expiresAt: Date.now() + 60_000 };
            }
            return listings;
        }
    } catch (error) {
        console.warn("[careers] using fallback job listings because lookup timed out or failed", error);
    }

    if (useCache) {
        cachedJobListings = { data: FALLBACK_JOB_LISTINGS, expiresAt: Date.now() + 30_000 };
    }
    return FALLBACK_JOB_LISTINGS;
}
