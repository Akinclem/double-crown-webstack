import "dotenv/config";
import pg from "pg";
import bcrypt from "bcryptjs";
import crypto from "node:crypto";
import * as blogSeedMod from "../lib/blog-seed.ts";
import * as reviewsSeedMod from "../lib/reviews-seed.ts";

const SEED_POSTS = blogSeedMod.SEED_POSTS || blogSeedMod.default?.SEED_POSTS || [];
const SEED_REVIEWS = reviewsSeedMod.SEED_REVIEWS || reviewsSeedMod.default?.SEED_REVIEWS || [];

const connectionString = (process.env.DIRECT_URL || process.env.DATABASE_URL || "").replace(/^["']|["']$/g, "");

if (!connectionString) {
  console.error("[db:seed] Missing DATABASE_URL / DIRECT_URL in environment.");
  process.exit(1);
}

const isLocal = connectionString.includes("localhost") || connectionString.includes("127.0.0.1");

const client = new pg.Client({
  connectionString,
  ssl: isLocal ? false : { rejectUnauthorized: false },
});

const cuid = () => "dc" + crypto.randomBytes(11).toString("hex");

const SEED_JOBS = [
  {
    title: "Home Care Assistant (Domiciliary Care)",
    slug: "care-assistant",
    type: "Full-time / Part-time",
    location: "Beith, Dalry & Kilbirnie (North Ayrshire)",
    description:
      "Deliver compassionate, person-centred personal care, medication prompting, meal preparation, and companionship to adults and older people in their own homes across the Garnock Valley and North Ayrshire. Full paid induction, shadowing, and SVQ progression provided.",
    active: true,
    requiresSSSC: true,
    preferredQualifications: "SVQ Level 2 Health & Social Care (or willingness to work towards within SSSC registration window); Full UK Driving Licence preferred.",
  },
  {
    title: "Senior Care Worker",
    slug: "senior-carer",
    type: "Full-time",
    location: "Paisley, Johnstone & Renfrewshire",
    description:
      "Lead community care visits across Renfrewshire, mentor new care assistants during shadowing shifts, conduct spot-check quality observations, and collaborate with our Care Coordinators to keep person-centred care plans up to date.",
    active: true,
    requiresSSSC: true,
    preferredQualifications: "SVQ Level 3 Health & Social Care, active SSSC Registration, PVG Scheme membership, and 1+ year of supervisory or senior domiciliary care experience.",
  },
  {
    title: "Live-In Care Specialist",
    slug: "live-in-care-specialist",
    type: "Full-time (Rotational)",
    location: "Greater Glasgow, Renfrewshire & Ayrshire",
    description:
      "Provide dedicated 1-to-1 residential companionship and daily living support in the client's own home, enabling older adults and couples to remain safely independent in familiar surroundings as a genuine alternative to care home admission.",
    active: true,
    requiresSSSC: true,
    preferredQualifications: "Minimum 1 year of live-in or complex domiciliary care experience, SSSC registration, and enhanced PVG clearance.",
  },
  {
    title: "Housing Support & Enablement Worker",
    slug: "housing-support-worker",
    type: "Full-time / Flexible",
    location: "Irvine, Kilwinning & Stevenston (North Ayrshire)",
    description:
      "Empower adults living in the community to maintain their tenancy, build independent living skills, attend medical and social appointments, and engage actively in local community life under our registered Housing Support service.",
    active: true,
    requiresSSSC: true,
    preferredQualifications: "Experience in supported living or community housing support; SVQ Level 2/3 in Social Services and Healthcare desirable.",
  },
  {
    title: "Specialist Dementia Care Practitioner",
    slug: "dementia-care-practitioner",
    type: "Part-time / Full-time",
    location: "Renfrewshire & Greater Glasgow",
    description:
      "Deliver calm, structured cognitive and memory-care support tailored around familiar routines for individuals living with Alzheimer's or dementia, while providing reassurance and practical respite for family carers.",
    active: true,
    requiresSSSC: true,
    preferredQualifications: "Promoting Excellence in Dementia Care training (Skilled/Enhanced level) and SSSC registration.",
  },
  {
    title: "Care Coordinator",
    slug: "care-coordinator",
    type: "Full-time (Office & On-Call Rota)",
    location: "Beith Head Office (KA15 1AB)",
    description:
      "Coordinate staff rotas, manage continuity of care across Renfrewshire and North Ayrshire, conduct initial home care assessments with families, and ensure 100% visit compliance alongside the Registered Manager.",
    active: true,
    requiresSSSC: true,
    preferredQualifications: "SVQ Level 3 in Social Services & Healthcare, prior care scheduling/coordination experience, and full UK driving licence.",
  },
];

async function run() {
  await client.connect();
  console.log("✅ Connected to PostgreSQL database:", connectionString.replace(/:[^:@]+@/, ":***@"));

  // 1. Remove legacy/non-existent AdminUser accounts (and any active sessions) & seed official @dccare.uk accounts
  const removedEmails = [
    "admin@dccare.uk",
    "manager@dccare.uk",
    "deputy@dccare.uk",
    "coordinator@dccare.uk",
    "qa@dccare.uk",
  ];
  await client.query(
    `DELETE FROM "PortalSession" WHERE "adminUserId" IN (SELECT id FROM "AdminUser" WHERE email LIKE '%@carebusiness.%' OR email = ANY($1::text[]))`,
    [removedEmails]
  );
  await client.query(
    `DELETE FROM "AdminUser" WHERE email LIKE '%@carebusiness.%' OR email = ANY($1::text[])`,
    [removedEmails]
  );

  const superAdminPassword =
    process.env.FALLBACK_ADMIN_PASSWORD || process.env.ADMIN_PASSWORD || "DoubleCrown!Admin2026";
  const adminPassword =
    process.env.ADMIN_PASSWORD || "DoubleCrown!Manager2026";

  const adminAccounts = [
    {
      email: "clement.akinnubi@dccare.uk",
      name: "Clement Akinnubi",
      role: "SUPER_ADMIN",
      password: process.env.ADMIN_PW_CLEMENT || superAdminPassword,
    },
    {
      email: "admin2@dccare.uk",
      name: "Double Crown Super Admin 2",
      role: "SUPER_ADMIN",
      password: process.env.ADMIN_PW_ADMIN2 || superAdminPassword,
    },
    {
      email: "alex.adekanmbi@dccare.uk",
      name: "Alex Adekanmbi",
      role: "SUPER_ADMIN",
      password: process.env.ADMIN_PW_ALEX || superAdminPassword,
    },
    {
      email: "john.smith@dccare.uk",
      name: "John Smith",
      role: "SERVICE_MANAGER",
      password: process.env.ADMIN_PW_JOHN_SMITH || adminPassword,
    },
  ];

  for (const acc of adminAccounts) {
    const hash = await bcrypt.hash(acc.password, 12);
    await client.query(
      `
      INSERT INTO "AdminUser" (id, email, name, "passwordHash", role, active, "createdAt", "updatedAt")
      VALUES ($1, $2, $3, $4, $5, true, NOW(), NOW())
      ON CONFLICT (email) DO UPDATE
      SET name = EXCLUDED.name,
          "passwordHash" = EXCLUDED."passwordHash",
          role = EXCLUDED.role,
          active = true,
          "updatedAt" = NOW();
      `,
      [cuid(), acc.email, acc.name, hash, acc.role]
    );
  }
  console.log(`✅ Synced ${adminAccounts.length} RBAC AdminUser accounts (@dccare.uk).`);

  // 2. Normalize any legacy "Care Business Group" text in existing BlogPost rows & upsert all 6 official SEED_POSTS
  await client.query(`
    UPDATE "BlogPost"
    SET author = 'Double Crown Healthcare Team',
        title = REPLACE(title, 'Care Business Group', 'Double Crown Healthcare'),
        excerpt = REPLACE(excerpt, 'Care Business Group', 'Double Crown Healthcare'),
        content = REPLACE(content, 'Care Business Group', 'Double Crown Healthcare'),
        "seoTitle" = REPLACE(COALESCE("seoTitle", ''), 'Care Business Group', 'Double Crown Healthcare'),
        "seoDescription" = REPLACE(COALESCE("seoDescription", ''), 'Care Business Group', 'Double Crown Healthcare')
    WHERE author ILIKE '%Care Business%'
       OR content ILIKE '%Care Business%'
       OR excerpt ILIKE '%Care Business%';
  `);

  for (let i = 0; i < SEED_POSTS.length; i++) {
    const post = SEED_POSTS[i];
    const createdAt = new Date(Date.now() - (i + 1) * 3 * 86400_000);
    await client.query(
      `
      INSERT INTO "BlogPost" (
        id, title, slug, excerpt, content, "coverImage", author, category, tags,
        published, featured, "seoTitle", "seoDescription", "readingTime", "createdAt", "updatedAt"
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, true, $10, $11, $12, $13, $14, NOW())
      ON CONFLICT (slug) DO UPDATE
      SET title = EXCLUDED.title,
          excerpt = EXCLUDED.excerpt,
          content = EXCLUDED.content,
          "coverImage" = EXCLUDED."coverImage",
          author = EXCLUDED.author,
          category = EXCLUDED.category,
          tags = EXCLUDED.tags,
          published = true,
          featured = EXCLUDED.featured,
          "seoTitle" = EXCLUDED."seoTitle",
          "seoDescription" = EXCLUDED."seoDescription",
          "readingTime" = EXCLUDED."readingTime",
          "updatedAt" = NOW();
      `,
      [
        cuid(),
        post.title,
        post.slug,
        post.excerpt,
        post.content,
        post.coverImage,
        "Double Crown Healthcare Team",
        post.category,
        post.tags,
        post.featured,
        post.seoTitle,
        post.seoDescription,
        post.readingTime,
        createdAt,
      ]
    );
  }
  const blogCountRes = await client.query(`SELECT COUNT(*)::int AS count FROM "BlogPost" WHERE published = true`);
  console.log(`✅ Synced BlogPost table (${blogCountRes.rows[0].count} published articles).`);

  // 3. Upsert Scottish Care Job Listings
  for (const job of SEED_JOBS) {
    await client.query(
      `
      INSERT INTO "JobListing" (
        id, title, slug, type, location, description, active,
        "requiresSSSC", "preferredQualifications", "createdAt", "updatedAt"
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, NOW(), NOW())
      ON CONFLICT (slug) DO UPDATE
      SET title = EXCLUDED.title,
          type = EXCLUDED.type,
          location = EXCLUDED.location,
          description = EXCLUDED.description,
          active = EXCLUDED.active,
          "requiresSSSC" = EXCLUDED."requiresSSSC",
          "preferredQualifications" = EXCLUDED."preferredQualifications",
          "updatedAt" = NOW();
      `,
      [
        cuid(),
        job.title,
        job.slug,
        job.type,
        job.location,
        job.description,
        job.active,
        job.requiresSSSC,
        job.preferredQualifications,
      ]
    );
  }
  console.log(`✅ Synced ${SEED_JOBS.length} Scottish Care JobListings.`);

  // 4. Upsert Verified Client & Family Reviews
  for (const rev of SEED_REVIEWS) {
    await client.query(
      `
      INSERT INTO "Review" (
        id, "reviewerName", relationship, rating, title, content,
        approved, featured, "createdAt", "updatedAt"
      )
      VALUES ($1, $2, $3, $4, $5, $6, true, true, $7, NOW())
      ON CONFLICT (id) DO UPDATE
      SET "reviewerName" = EXCLUDED."reviewerName",
          relationship = EXCLUDED.relationship,
          rating = EXCLUDED.rating,
          title = EXCLUDED.title,
          content = EXCLUDED.content,
          approved = true,
          featured = true,
          "updatedAt" = NOW();
      `,
      [
        rev.id,
        rev.reviewerName,
        rev.relationship,
        rev.rating,
        rev.title,
        rev.content,
        new Date(rev.createdAt),
      ]
    );
  }
  console.log(`✅ Synced ${SEED_REVIEWS.length} approved & featured client Reviews.`);

  // 5. Ensure upcoming available InterviewSlots exist for the next 14 days
  const existingSlots = await client.query(`
    SELECT COUNT(*)::int AS count FROM "InterviewSlot"
    WHERE status = 'AVAILABLE' AND "startAt" > NOW()
  `);
  if (existingSlots.rows[0].count < 6) {
    let createdSlots = 0;
    const baseDay = new Date();
    baseDay.setUTCHours(10, 0, 0, 0);
    for (let d = 1; d <= 10; d++) {
      const day = new Date(baseDay.getTime() + d * 86400_000);
      const dow = day.getUTCDay();
      if (dow === 0 || dow === 6) continue; // Mon-Fri only
      for (const hour of [10, 14]) {
        const startAt = new Date(day);
        startAt.setUTCHours(hour, 0, 0, 0);
        const endAt = new Date(startAt.getTime() + 45 * 60_000);
        await client.query(
          `
          INSERT INTO "InterviewSlot" (id, "organiserId", "startAt", "endAt", duration, timezone, location, status, "createdAt", "updatedAt")
          VALUES ($1, 'manager@dccare.uk', $2, $3, 45, 'Europe/London', 'Microsoft Teams / Beith Hub (38 Strand Street, KA15 1DT)', 'AVAILABLE', NOW(), NOW())
          `,
          [cuid(), startAt, endAt]
        );
        createdSlots++;
      }
    }
    console.log(`✅ Created ${createdSlots} upcoming available InterviewSlots.`);
  } else {
    console.log(`✅ ${existingSlots.rows[0].count} upcoming available InterviewSlots already present.`);
  }

  await client.end();
  console.log("🎉 Database seed and brand normalization complete!");
}

run().catch((err) => {
  console.error("[db:seed] Error:", err);
  process.exit(1);
});
