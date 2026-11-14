-- CreateEnum
CREATE TYPE "InterviewSlotStatus" AS ENUM ('AVAILABLE', 'BOOKED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "EmailDeliveryStatus" AS ENUM ('PENDING', 'SENT', 'FAILED');

-- AlterEnum
ALTER TYPE "ApplicationStatus" ADD VALUE 'INTERVIEW_ATTENDED';

-- AlterTable
ALTER TABLE "BlogPost" ALTER COLUMN "author" SET DEFAULT 'Double Crown Healthcare Limited';

-- AlterTable
ALTER TABLE "ContactEnquiry" ADD COLUMN     "assessmentType" TEXT,
ADD COLUMN     "calendarEventId" TEXT,
ADD COLUMN     "postcode" TEXT,
ADD COLUMN     "preferredDate" TIMESTAMP(3),
ADD COLUMN     "recipient" TEXT,
ADD COLUMN     "teamsLink" TEXT,
ADD COLUMN     "urgency" TEXT;

-- AlterTable
ALTER TABLE "InterviewBooking" ADD COLUMN     "duration" INTEGER,
ADD COLUMN     "link" TEXT,
ADD COLUMN     "location" TEXT,
ADD COLUMN     "participants" TEXT,
ADD COLUMN     "slotId" TEXT;

-- AlterTable
ALTER TABLE "JobApplication" ADD COLUMN     "legalHold" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "Staff" DROP COLUMN "onboardingChecklist",
ADD COLUMN     "bankDetails" TEXT,
ADD COLUMN     "legalHold" BOOLEAN NOT NULL DEFAULT false;

-- CreateTable
CREATE TABLE "OnboardingTask" (
    "id" TEXT NOT NULL,
    "staffId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "evidencePath" TEXT,
    "owner" TEXT,
    "dueDate" TIMESTAMP(3),
    "approvedBy" TEXT,
    "approvedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "OnboardingTask_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StaffSequence" (
    "id" TEXT NOT NULL DEFAULT 'ZAC-SEQ',
    "currentValue" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "StaffSequence_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RateLimit" (
    "key" TEXT NOT NULL,
    "count" INTEGER NOT NULL,
    "resetAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RateLimit_pkey" PRIMARY KEY ("key")
);

-- CreateTable
CREATE TABLE "InterviewSlot" (
    "id" TEXT NOT NULL,
    "organiserId" TEXT NOT NULL,
    "startAt" TIMESTAMP(3) NOT NULL,
    "endAt" TIMESTAMP(3) NOT NULL,
    "duration" INTEGER NOT NULL,
    "timezone" TEXT NOT NULL DEFAULT 'Europe/London',
    "location" TEXT,
    "link" TEXT,
    "status" "InterviewSlotStatus" NOT NULL DEFAULT 'AVAILABLE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "InterviewSlot_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EmailOutbox" (
    "id" TEXT NOT NULL,
    "toEmail" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "htmlBody" TEXT NOT NULL,
    "textBody" TEXT,
    "icsAttachment" TEXT,
    "status" "EmailDeliveryStatus" NOT NULL DEFAULT 'PENDING',
    "retryCount" INTEGER NOT NULL DEFAULT 0,
    "lastError" TEXT,
    "sentAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "EmailOutbox_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JobListing" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "requiresSSSC" BOOLEAN NOT NULL DEFAULT false,
    "preferredQualifications" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "JobListing_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "OnboardingTask_staffId_idx" ON "OnboardingTask"("staffId");

-- CreateIndex
CREATE INDEX "OnboardingTask_status_idx" ON "OnboardingTask"("status");

-- CreateIndex
CREATE INDEX "InterviewSlot_organiserId_idx" ON "InterviewSlot"("organiserId");

-- CreateIndex
CREATE INDEX "InterviewSlot_startAt_status_idx" ON "InterviewSlot"("startAt", "status");

-- CreateIndex
CREATE INDEX "EmailOutbox_status_retryCount_idx" ON "EmailOutbox"("status", "retryCount");

-- CreateIndex
CREATE UNIQUE INDEX "JobListing_slug_key" ON "JobListing"("slug");

-- CreateIndex
CREATE INDEX "JobListing_active_idx" ON "JobListing"("active");

-- CreateIndex
CREATE INDEX "JobListing_slug_idx" ON "JobListing"("slug");

-- CreateIndex
CREATE INDEX "ContactEnquiry_type_idx" ON "ContactEnquiry"("type");

-- CreateIndex
CREATE INDEX "InterviewBooking_slotId_idx" ON "InterviewBooking"("slotId");

-- CreateIndex
CREATE INDEX "JobApplication_legalHold_idx" ON "JobApplication"("legalHold");

-- CreateIndex
CREATE INDEX "Staff_legalHold_idx" ON "Staff"("legalHold");

-- AddForeignKey
ALTER TABLE "OnboardingTask" ADD CONSTRAINT "OnboardingTask_staffId_fkey" FOREIGN KEY ("staffId") REFERENCES "Staff"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InterviewBooking" ADD CONSTRAINT "InterviewBooking_slotId_fkey" FOREIGN KEY ("slotId") REFERENCES "InterviewSlot"("id") ON DELETE SET NULL ON UPDATE CASCADE;

