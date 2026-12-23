import { eq, sql } from "drizzle-orm";
import { z } from "zod";
import type { Database } from "./db/client";
import { landingSignups, landingTests, landingVisits } from "./db/schema";

/** Public waitlist pages to validate an idea without ads or paid services (H33). */

export const slugSchema = z
  .string()
  .trim()
  .min(1)
  .max(60)
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "slug: lowercase letters, digits and hyphens only");

export const createTestSchema = z.object({
  slug: slugSchema,
  title: z.string().trim().min(1).max(120),
  pitch: z.string().trim().min(1).max(2000),
});

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .max(254)
  .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "invalid email");

export async function createTest(db: Database, input: unknown) {
  const values = createTestSchema.parse(input);
  const [row] = await db.insert(landingTests).values(values).onConflictDoNothing().returning();
  return row ?? null; // null when the slug already exists
}

/** The test for a slug, or null when it does not exist or is not active. */
export async function getTest(db: Database, slug: string) {
  const [row] = await db.select().from(landingTests).where(eq(landingTests.slug, slug));
  return row?.active ? row : null;
}

export async function recordVisit(db: Database, testId: number) {
  await db.insert(landingVisits).values({ testId });
}

export type SignupResult = "ok" | "duplicate" | "invalid" | "inactive";

/** Stores a normalized email once per test; duplicates are reported but not stored. */
export async function addSignup(db: Database, slug: string, email: unknown): Promise<SignupResult> {
  const parsed = emailSchema.safeParse(email);
  if (!parsed.success) return "invalid";
  const test = await getTest(db, slug);
  if (!test) return "inactive";
  const inserted = await db
    .insert(landingSignups)
    .values({ testId: test.id, email: parsed.data })
    .onConflictDoNothing()
    .returning({ id: landingSignups.id });
  return inserted.length ? "ok" : "duplicate";
}

export type TestStats = {
  slug: string;
  title: string;
  active: boolean;
  visits: number;
  signups: number;
  /** signups / visits, 0 without visits. */
  conversion: number;
};

export async function statsByTest(db: Database): Promise<TestStats[]> {
  const rows = await db
    .select({
      slug: landingTests.slug,
      title: landingTests.title,
      active: landingTests.active,
      visits: sql<number>`(select count(*) from landing_visits v where v.test_id = landing_tests.id)::int`,
      signups: sql<number>`(select count(*) from landing_signups s where s.test_id = landing_tests.id)::int`,
    })
    .from(landingTests)
    .orderBy(landingTests.createdAt, landingTests.id);
  return rows.map((r) => ({ ...r, conversion: r.visits ? r.signups / r.visits : 0 }));
}

