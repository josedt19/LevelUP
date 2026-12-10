import { PrismaClient } from "@prisma/client";

// Una sola conexión a la base de datos para toda la aplicación
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const db = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;