import { PrismaClient } from '@prisma/client';

// Vercel's Prisma Postgres integration exposes these variables under different
// names. Prisma schema uses DATABASE_URL, so normalize the available URL before
// creating the client. Keep an explicitly configured DATABASE_URL as highest priority.
if (!process.env.DATABASE_URL) {
  const runtimeDatabaseUrl =
    process.env.DATABASE_URL_POOLED ||
    process.env.PRISMA_DATABASE_URL ||
    process.env.POSTGRES_URL;

  if (runtimeDatabaseUrl) {
    process.env.DATABASE_URL = runtimeDatabaseUrl;
  }
}

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
