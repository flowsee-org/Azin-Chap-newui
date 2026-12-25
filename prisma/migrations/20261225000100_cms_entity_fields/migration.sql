-- CMS editing fields that preserve the exact website presentation for entities.
ALTER TABLE "Product" ADD COLUMN "specCode" TEXT;

ALTER TABLE "ServiceText" ADD COLUMN "specs" JSONB;

ALTER TABLE "ProjectText"
    ADD COLUMN "material" TEXT,
    ADD COLUMN "clientName" TEXT;

ALTER TABLE "MachineText"
    ADD COLUMN "code" TEXT,
    ADD COLUMN "category" TEXT,
    ADD COLUMN "subtitle" TEXT,
    ADD COLUMN "specs" JSONB;

ALTER TABLE "CertificationText"
    ADD COLUMN "status" TEXT,
    ADD COLUMN "scope" TEXT;
