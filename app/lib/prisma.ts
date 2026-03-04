import { PrismaClient } from "@prisma/client";
import { envConfig } from "./env";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ?? new PrismaClient({
    datasourceUrl: envConfig.databaseUrl,
    log: envConfig.isDevelopment ? ['query', 'error', 'warn'] : ['error'],
  });

if (envConfig.isDevelopment) {
  globalForPrisma.prisma = prisma;
}
