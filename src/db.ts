import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";

// Проверка стоит внутри функции, чтобы ошибка попадала в catch, а не срабатывала в момент сборки.
export function getOrigin() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("DATABASE_URL is missing");
  }

  return { connectionString };
}

let prisma: PrismaClient | undefined;

export function getPrisma() {
  if (prisma) {
    return prisma;
  }

  const { connectionString } = getOrigin();
  const adapter = new PrismaPg({ connectionString });
  prisma = new PrismaClient({ adapter });
  return prisma;
}

export async function checkDatabase() {
  await getPrisma().$queryRaw`SELECT 1`;
}
