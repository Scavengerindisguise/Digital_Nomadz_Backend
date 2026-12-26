import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";

// const connectionString = process.env.DATABASE_URL;
const connectionString = process.env.DATABASE_URL_NEON_POOLED;
if (!connectionString) {
  throw new Error("DATABASE_URL is not set");
}

export const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
  log:
    process.env.NODE_ENV === "development"
      ? ["query", "error", "warn"]
      : ["error"],
});

export async function connectDB(): Promise<void> {
  await prisma.$connect();
  console.log("DB connected via Prisma");
}

export async function disconnectDB(): Promise<void> {
  await prisma.$disconnect();
}
