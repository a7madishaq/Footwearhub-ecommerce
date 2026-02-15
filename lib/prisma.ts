import "dotenv/config";
import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const globalForPrisma = global as unknown as {prisma : PrismaClient | undefined};

const dbUrl = process.env.DATABASE_URL;

if (!dbUrl) {
    
    throw new Error("DATABASE_URL environment variable is not set");
}

const pool = new Pool({

    connectionString: dbUrl ,
});

const adapter = new PrismaPg(pool);

const prisma = globalForPrisma.prisma || new PrismaClient({ adapter });

if(process.env.NODE_ENV === "development"){

    globalForPrisma.prisma = prisma;
}

export default prisma;
