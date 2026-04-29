import { PrismaClient } from "@prisma/client";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";


console.log("Initializing Prisma client with PostgreSQL adapter...", process.env.DATABASE_URL);
const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL,
});

const adapter = new PrismaPg(pool);

export const prisma = new PrismaClient({
  adapter,
});
