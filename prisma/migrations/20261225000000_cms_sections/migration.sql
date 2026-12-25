-- Separate CMS: structured bilingual content sections + revision history.
CREATE TABLE "ContentSection" (
    "id" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "page" TEXT NOT NULL DEFAULT 'home',
    "groupFa" TEXT NOT NULL DEFAULT '',
    "groupEn" TEXT,
    "labelFa" TEXT NOT NULL,
    "labelEn" TEXT NOT NULL,
    "descriptionFa" TEXT,
    "descriptionEn" TEXT,
    "icon" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "dataFa" JSONB NOT NULL,
    "dataEn" JSONB NOT NULL,
    "updatedById" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "ContentSection_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "ContentRevision" (
    "id" TEXT NOT NULL,
    "sectionKey" TEXT NOT NULL,
    "action" TEXT NOT NULL DEFAULT 'UPDATE',
    "dataFa" JSONB NOT NULL,
    "dataEn" JSONB NOT NULL,
    "userId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ContentRevision_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "ContentSection_key_key" ON "ContentSection"("key");
CREATE INDEX "ContentSection_page_sortOrder_idx" ON "ContentSection"("page", "sortOrder");
CREATE INDEX "ContentRevision_sectionKey_createdAt_idx" ON "ContentRevision"("sectionKey", "createdAt");
ALTER TABLE "ContentRevision" ADD CONSTRAINT "ContentRevision_sectionKey_fkey" FOREIGN KEY ("sectionKey") REFERENCES "ContentSection"("key") ON DELETE CASCADE ON UPDATE CASCADE;
