/**
 * Double Crown Healthcare — Turnkey Supabase Cloud Migration Utility
 * Usage:
 *   1. Update DATABASE_URL (port 6543 pooler) and DIRECT_URL (port 5432 direct) in .env
 *      or pass SUPABASE_DIRECT_URL="postgresql://..."
 *   2. Run: npm run db:migrate-supabase
 *
 * This script:
 *   - Verifies connectivity to the target PostgreSQL / Supabase database
 *   - Runs `npx prisma migrate deploy` to apply all Prisma migrations deterministically
 *   - Runs `node --import tsx scripts/seed-db.mjs` to seed RBAC AdminUsers, Scottish Job Listings,
 *     Blog Posts, Reviews, and Interview Slots
 */
import "dotenv/config";
import { spawnSync } from "node:child_process";
import process from "node:process";

const targetUrl = (process.env.SUPABASE_DIRECT_URL || process.env.DIRECT_URL || process.env.DATABASE_URL || "").replace(/^["']|["']$/g, "");

if (!targetUrl) {
  console.error("❌ Missing DIRECT_URL or DATABASE_URL in .env.");
  process.exit(1);
}

console.log("🚀 Starting Double Crown Healthcare -> Supabase PostgreSQL Migration");
console.log("   Target:", targetUrl.replace(/:[^:@]+@/, ":***@"));

function runStep(label, command) {
  console.log(`\n── ${label} (${command}) ──`);
  const [exe, ...args] = process.platform === "win32"
    ? ["cmd.exe", "/d", "/s", "/c", command]
    : ["sh", "-c", command];

  const res = spawnSync(exe, args, {
    stdio: "inherit",
    env: {
      ...process.env,
      DIRECT_URL: targetUrl,
      DATABASE_URL: process.env.DATABASE_URL || targetUrl,
    },
  });

  if (res.status !== 0) {
    console.error(`❌ Step failed: ${label}`);
    process.exit(res.status ?? 1);
  }
}

runStep("1. Generate Prisma Client", "npx prisma generate");
runStep("2. Deploy Prisma Migrations to Target Database", "npx prisma migrate deploy");
runStep("3. Seed RBAC Admin Accounts, Job Listings, Blog Posts & Reviews", "node --import tsx scripts/seed-db.mjs");

console.log("\n✅ Supabase database migration and seeding completed successfully!");

