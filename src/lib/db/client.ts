import { PGlite } from "@electric-sql/pglite";
import { neon } from "@neondatabase/serverless";
import { drizzle as drizzleNeon } from "drizzle-orm/neon-http";
import { drizzle as drizzlePglite } from "drizzle-orm/pglite";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { MIGRATION_SQL } from "@/lib/db/migrate";
import * as schema from "@/lib/db/schema";

type Database =
  | ReturnType<typeof drizzleNeon<typeof schema>>
  | ReturnType<typeof drizzlePglite<typeof schema>>;

const globalForDb = globalThis as unknown as {
  mahnegarDb?: Database;
  mahnegarReady?: Promise<Database>;
};

function splitSql(sqlText: string) {
  return sqlText
    .split(";")
    .map((statement) => statement.trim())
    .filter(Boolean);
}

async function createDatabase(): Promise<Database> {
  if (process.env.DATABASE_URL) {
    const sql = neon(process.env.DATABASE_URL);
    for (const statement of splitSql(MIGRATION_SQL)) {
      await sql.query(statement);
    }
    return drizzleNeon(sql, { schema });
  }

  const dataDir = path.join(process.cwd(), ".data", "mahnegar");
  mkdirSync(dataDir, { recursive: true });
  const client = new PGlite(dataDir);
  await client.exec(
    MIGRATION_SQL.replace("CREATE EXTENSION IF NOT EXISTS pgcrypto;", ""),
  );
  return drizzlePglite(client, { schema });
}

export async function getDb() {
  if (globalForDb.mahnegarDb) {
    return globalForDb.mahnegarDb;
  }

  if (!globalForDb.mahnegarReady) {
    globalForDb.mahnegarReady = createDatabase().then((db) => {
      globalForDb.mahnegarDb = db;
      return db;
    });
  }

  return globalForDb.mahnegarReady;
}
