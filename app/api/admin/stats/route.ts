import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { ALL_PORTAL_ROLES, requirePortal } from "@/lib/security";

const EMPTY_STATS = {
    applications: { total: 0, new: 0, shortlisted: 0, interviewBooked: 0, offered: 0 },
    staff: { total: 0, onboarding: 0, active: 0 },
    interviews: { availableSlots: 0 },
    references: { pending: 0 },
    reviews: {
        total: 0,
        approved: 0,
        pending: 0,
        approvalRate: 0,
        averageRating: 0,
        ratingDistribution: [1, 2, 3, 4, 5].map((r) => ({ rating: r, count: 0 })),
    },
    messages: { total: 0, new: 0 },
    blog: { total: 0, published: 0, drafts: 0 },
    careers: { total: 0, active: 0 },
    emailOutbox: { pending: 0, failed: 0 },
    recentAudit: [] as Array<{
        id: string;
        userName: string;
        userRole: string;
        action: string;
        entityType: string;
        createdAt: string;
    }>,
};

export async function GET(req: NextRequest) {
    const auth = await requirePortal(req, ALL_PORTAL_ROLES);
    if (auth.response) return auth.response;

    try {
        const isSuperAdmin = auth.user.role === "SUPER_ADMIN";

        const [
            totalApplications,
            newApplications,
            shortlistedApplications,
            interviewBookedApplications,
            offeredApplications,
            totalStaff,
            onboardingStaff,
            activeStaff,
            availableSlots,
            pendingReferences,
            totalReviews,
            approvedReviews,
            averageRating,
            ratingDistribution,
            totalMessages,
            newMessages,
            totalBlogPosts,
            publishedBlogPosts,
            totalJobs,
            activeJobs,
            pendingEmails,
            failedEmails,
            recentAuditRows,
        ] = await Promise.all([
            prisma.jobApplication.count(),
            prisma.jobApplication.count({ where: { status: "SUBMITTED" } }),
            prisma.jobApplication.count({ where: { status: "SHORTLISTED" } }),
            prisma.jobApplication.count({
                where: { status: { in: ["INTERVIEW_BOOKED", "INTERVIEW_ATTENDED"] } },
            }),
            prisma.jobApplication.count({ where: { status: "OFFERED" } }),
            prisma.staff.count(),
            prisma.staff.count({ where: { status: "ONBOARDING" } }),
            prisma.staff.count({ where: { status: "ACTIVE" } }),
            prisma.interviewSlot.count({
                where: { status: "AVAILABLE", startAt: { gt: new Date() } },
            }),
            prisma.referenceRequest.count({
                where: { status: { in: ["PENDING", "SENT", "OPENED"] } },
            }),
            prisma.review.count(),
            prisma.review.count({ where: { approved: true } }),
            prisma.review.aggregate({ _avg: { rating: true } }),
            Promise.all(
                [1, 2, 3, 4, 5].map(async (rating) => ({
                    rating,
                    count: await prisma.review.count({ where: { rating } }),
                }))
            ),
            prisma.contactEnquiry.count(),
            prisma.contactEnquiry.count({ where: { status: "new" } }),
            prisma.blogPost.count(),
            prisma.blogPost.count({ where: { published: true } }),
            prisma.jobListing.count(),
            prisma.jobListing.count({ where: { active: true } }),
            prisma.emailOutbox.count({ where: { status: "PENDING" } }),
            prisma.emailOutbox.count({ where: { status: "FAILED" } }),
            isSuperAdmin
                ? prisma.auditLog.findMany({
                      orderBy: { createdAt: "desc" },
                      take: 6,
                      select: {
                          id: true,
                          userName: true,
                          userRole: true,
                          action: true,
                          entityType: true,
                          createdAt: true,
                      },
                  })
                : Promise.resolve([]),
        ]);

        const approvalRate =
            totalReviews > 0 ? Math.round((approvedReviews / totalReviews) * 100) : 0;

        return NextResponse.json({
            applications: {
                total: totalApplications,
                new: newApplications,
                shortlisted: shortlistedApplications,
                interviewBooked: interviewBookedApplications,
                offered: offeredApplications,
            },
            staff: {
                total: totalStaff,
                onboarding: onboardingStaff,
                active: activeStaff,
            },
            interviews: {
                availableSlots,
            },
            references: {
                pending: pendingReferences,
            },
            reviews: {
                total: totalReviews,
                approved: approvedReviews,
                pending: Math.max(0, totalReviews - approvedReviews),
                approvalRate,
                averageRating: averageRating._avg.rating
                    ? Math.round(averageRating._avg.rating * 10) / 10
                    : 0,
                ratingDistribution,
            },
            messages: {
                total: totalMessages,
                new: newMessages,
            },
            blog: {
                total: totalBlogPosts,
                published: publishedBlogPosts,
                drafts: Math.max(0, totalBlogPosts - publishedBlogPosts),
            },
            careers: {
                total: totalJobs,
                active: activeJobs,
            },
            emailOutbox: {
                pending: pendingEmails,
                failed: failedEmails,
            },
            recentAudit: recentAuditRows.map((row) => ({
                ...row,
                createdAt: row.createdAt.toISOString(),
            })),
        });
    } catch (error) {
        console.error("[admin/stats] DB query failed:", error);
        return NextResponse.json(EMPTY_STATS, { status: 200 });
    }
}
