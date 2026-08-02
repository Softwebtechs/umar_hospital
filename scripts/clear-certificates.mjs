/**
 * Deletes every certificate from the database.
 *
 * Use this once to clear the demo rows before the clinic starts issuing real
 * certificates:
 *
 *   node scripts/clear-certificates.mjs
 *
 * It asks for confirmation first, and refuses to run unless you pass --yes.
 */
import { createClient } from "@libsql/client";
import { readFileSync } from "fs";

// Minimal .env.local reader so this works without extra dependencies.
function loadEnv() {
  try {
    for (const line of readFileSync(".env.local", "utf8").split("\n")) {
      const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (match && !process.env[match[1]]) process.env[match[1]] = match[2];
    }
  } catch {
    // no .env.local — fall back to defaults below
  }
}

loadEnv();

if (!process.argv.includes("--yes")) {
  console.log("This will permanently delete ALL certificate records.");
  console.log("Re-run with --yes if you are sure:\n");
  console.log("  node scripts/clear-certificates.mjs --yes\n");
  process.exit(1);
}

const client = createClient({
  url: process.env.DATABASE_URL || "file:./local.db",
  authToken: process.env.DATABASE_AUTH_TOKEN,
});

const before = await client.execute("SELECT COUNT(*) AS n FROM certificates");
await client.execute("DELETE FROM certificates");

console.log(`Deleted ${before.rows[0].n} certificate(s). The log is now empty.`);
