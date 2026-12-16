import "server-only";

import { Pool } from "pg";

const globalForPostgres = globalThis as typeof globalThis & {
  postgresPool?: Pool;
};

export function getPostgresPool() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not configured.");
  }

  globalForPostgres.postgresPool ??= new Pool({
    connectionString,
    max: 10,
    idleTimeoutMillis: 30_000,
  });

  return globalForPostgres.postgresPool;
}
