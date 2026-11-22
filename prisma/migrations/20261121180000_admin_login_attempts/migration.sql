-- CreateTable
CREATE TABLE "AdminLoginAttempt" (
    "ipAddress" TEXT NOT NULL,
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "windowStartedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AdminLoginAttempt_pkey" PRIMARY KEY ("ipAddress")
);

-- CreateIndex
CREATE INDEX "AdminLoginAttempt_windowStartedAt_idx" ON "AdminLoginAttempt"("windowStartedAt");

