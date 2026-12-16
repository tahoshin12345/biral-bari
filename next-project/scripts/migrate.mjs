import { readFile } from "node:fs/promises";
import nextEnv from "@next/env";
import pg from "pg";

const { loadEnvConfig } = nextEnv;
loadEnvConfig(process.cwd());

const { Pool } = pg;
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is required. Add your PostgreSQL connection string to .env.local.");
}

const pool = new Pool({ connectionString });
const client = await pool.connect();

try {
  await client.query("BEGIN");
  await client.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      version VARCHAR(100) PRIMARY KEY,
      applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);

  const migrations = [
    { version: "001_create_users", file: "001_create_users.sql" },
    { version: "002_create_sessions", file: "002_create_sessions.sql" },
  ];

  for (const migration of migrations) {
    const applied = await client.query(
      "SELECT version FROM schema_migrations WHERE version = $1",
      [migration.version],
    );

    if (applied.rowCount === 0) {
      const contents = await readFile(
        new URL(`../db/${migration.file}`, import.meta.url),
        "utf8",
      );
      await client.query(contents);
      await client.query("INSERT INTO schema_migrations (version) VALUES ($1)", [
        migration.version,
      ]);
    }
  }

  await client.query("COMMIT");
  console.log("Database migrations are up to date.");
} catch (error) {
  await client.query("ROLLBACK");
  throw error;
} finally {
  client.release();
  await pool.end();
}
