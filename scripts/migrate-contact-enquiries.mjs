import { readFile } from "node:fs/promises";
import pg from "pg";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error("DATABASE_URL is not configured. Set it before running this migration.");
  process.exitCode = 1;
} else {
  const client = new pg.Client({ connectionString });
  try {
    await client.connect();
    const sql = await readFile(new URL("../db/migrations/001_contact_enquiries.sql", import.meta.url), "utf8");
    await client.query(sql);
    console.log("Contact enquiries table and index are ready.");
  } catch (error) {
    console.error("Contact enquiries migration failed:", error instanceof Error ? error.message : "Unknown error");
    process.exitCode = 1;
  } finally {
    await client.end().catch(() => undefined);
  }
}
