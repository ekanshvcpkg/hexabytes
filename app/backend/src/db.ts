// db.ts — one shared database connection for the whole app.
// Written by the teacher (wiring, not core). Import `prisma` from here.
import "dotenv/config"; // loads DATABASE_URL from .env
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../generated/prisma/client.js";

// The adapter is the "driver": it knows how to talk to a SQLite file.
const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL! });

// The client is the "translator": JS calls in, SQL out.
export const prisma = new PrismaClient({ adapter });
