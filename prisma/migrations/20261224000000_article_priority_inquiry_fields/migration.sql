-- Add editorial ordering fields to articles so the admin panel can pin/prioritize posts.
ALTER TABLE "Article"
    ADD COLUMN "featured" BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN "priority" INTEGER NOT NULL DEFAULT 0;

CREATE INDEX "Article_status_featured_priority_publishedAt_idx"
    ON "Article"("status", "featured", "priority", "publishedAt");

-- Store structured contact form fields (first/last name split and inquiry subject).
ALTER TABLE "ContactInquiry"
    ADD COLUMN "lastName" TEXT,
    ADD COLUMN "subject" TEXT;
