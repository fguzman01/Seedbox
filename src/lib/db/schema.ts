import { sql } from "drizzle-orm";
import {
  boolean,
  index,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { INTENSITIES, PAIN_TYPES, VERTICALS, WILLINGNESS_TO_PAY } from "../pains";

/** Raw items collected from external sources, before AI extraction. */
export const signals = pgTable(
  "signals",
  {
    id: serial("id").primaryKey(),
    source: text("source").notNull(),
    domain: text("domain").notNull().default("software"),
    externalId: text("external_id").notNull(),
    url: text("url").notNull(),
    title: text("title"),
    body: text("body").notNull(),
    author: text("author"),
    publishedAt: timestamp("published_at", { withTimezone: true }).notNull(),
    fetchedAt: timestamp("fetched_at", { withTimezone: true }).notNull().default(sql`now()`),
    /** pending → processed | discarded, set by the extraction step (H2). */
    status: text("status", { enum: ["pending", "processed", "discarded"] })
      .notNull()
      .default("pending"),
    metadata: jsonb("metadata").$type<Record<string, unknown>>().notNull().default({}),
    processedAt: timestamp("processed_at", { withTimezone: true }),
  },
  (t) => [
    uniqueIndex("signals_source_external_id_idx").on(t.source, t.externalId),
    index("signals_published_at_idx").on(t.publishedAt),
  ],
);

export type Signal = typeof signals.$inferSelect;

/** A group of pains that describe the same problem (H3, ADR-0004). */
export const opportunities = pgTable("opportunities", {
  id: serial("id").primaryKey(),
  domain: text("domain").notNull().default("software"),
  /** Fixed when the opportunity is created: its pains all share this type (ADR-0012). */
  type: text("type", { enum: PAIN_TYPES }).notNull().default("concrete"),
  title: text("title").notNull(),
  summary: text("summary").notNull(),
  model: text("model").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().default(sql`now()`),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().default(sql`now()`),
  // Market assessment (H4, ADR-0005); null until `npm run assess` evaluates the opportunity.
  /** 10 = nobody solves it well, 0 = saturated market. */
  competitionScore: integer("competition_score"),
  competitionRationale: text("competition_rationale"),
  competitors: jsonb("competitors").$type<Competitor[]>(),
  /** 10 = one developer with AI can build it in a few weeks. */
  buildabilityScore: integer("buildability_score"),
  buildabilityRationale: text("buildability_rationale"),
  assessedAt: timestamp("assessed_at", { withTimezone: true }),
  assessmentModel: text("assessment_model"),
  /** Set when the user stars the opportunity (H7); null when it is not a favorite. */
  starredAt: timestamp("starred_at", { withTimezone: true }),
});

export interface Competitor {
  name: string;
  url: string;
  note: string;
}

export type Opportunity = typeof opportunities.$inferSelect;

/** A concrete problem extracted from a signal by the AI (H2). */
export const pains = pgTable(
  "pains",
  {
    id: serial("id").primaryKey(),
    signalId: integer("signal_id")
      .notNull()
      .references(() => signals.id, { onDelete: "cascade" }),
    type: text("type", { enum: PAIN_TYPES }).notNull().default("concrete"),
    description: text("description").notNull(),
    persona: text("persona").notNull(),
    quote: text("quote").notNull(),
    vertical: text("vertical", { enum: VERTICALS }).notNull(),
    intensity: text("intensity", { enum: INTENSITIES }).notNull(),
    willingnessToPay: text("willingness_to_pay", { enum: WILLINGNESS_TO_PAY }).notNull(),
    model: text("model").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().default(sql`now()`),
    /** null until the clustering step assigns the pain to an opportunity. */
    opportunityId: integer("opportunity_id").references(() => opportunities.id, {
      onDelete: "set null",
    }),
  },
  (t) => [
    index("pains_signal_id_idx").on(t.signalId),
    index("pains_vertical_idx").on(t.vertical),
    index("pains_opportunity_id_idx").on(t.opportunityId),
  ],
);

export type Pain = typeof pains.$inferSelect;

/** Free-form notes the user keeps on an opportunity (H7). */
export const notes = pgTable(
  "notes",
  {
    id: serial("id").primaryKey(),
    opportunityId: integer("opportunity_id")
      .notNull()
      .references(() => opportunities.id, { onDelete: "cascade" }),
    body: text("body").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().default(sql`now()`),
  },
  (t) => [index("notes_opportunity_id_idx").on(t.opportunityId)],
);

export type Note = typeof notes.$inferSelect;

/**
 * One row per results submission from the Claude Code analyst (H10): when it arrived and how
 * many items it carried, so the site can tell whether the daily analysis is still running.
 */
export const agentDeliveries = pgTable(
  "agent_deliveries",
  {
    id: serial("id").primaryKey(),
    kind: text("kind", { enum: ["extract", "cluster", "assess"] }).notNull(),
    /** Entries in the submission (posts, pains or opportunities). */
    items: integer("items").notNull(),
    /** Entries that passed validation and were stored. */
    accepted: integer("accepted").notNull(),
    receivedAt: timestamp("received_at", { withTimezone: true }).notNull().default(sql`now()`),
  },
  (t) => [index("agent_deliveries_kind_received_at_idx").on(t.kind, t.receivedAt)],
);

export type AgentDelivery = typeof agentDeliveries.$inferSelect;

export const INGEST_RUN_STATUSES = ["ok", "skipped", "error"] as const;
export type IngestRunStatus = (typeof INGEST_RUN_STATUSES)[number];

/**
 * One row per source and `ingest` run (H14): whether the source ran ("ok"), was left out because
 * it has no configuration ("skipped") or failed ("error"), with its counts. Keyed by source id
 * only, so any future source (e.g. Stack Exchange, H16) is recorded without schema changes.
 */
export const ingestRuns = pgTable(
  "ingest_runs",
  {
    id: serial("id").primaryKey(),
    source: text("source").notNull(),
    status: text("status", { enum: INGEST_RUN_STATUSES }).notNull(),
    /** Items returned by the source (0 when skipped or failed). */
    fetched: integer("fetched").notNull().default(0),
    /** New items stored (duplicates are not counted). */
    inserted: integer("inserted").notNull().default(0),
    /** Why the source was skipped or failed; for the logs, not shown on the site. */
    message: text("message"),
    ranAt: timestamp("ran_at", { withTimezone: true }).notNull().default(sql`now()`),
  },
  (t) => [index("ingest_runs_source_ran_at_idx").on(t.source, t.ranAt)],
);

export type IngestRun = typeof ingestRuns.$inferSelect;

/** A public waitlist page used to validate an idea without paid services (H33). Served at /prueba/<slug>. */
export const landingTests = pgTable(
  "landing_tests",
  {
    id: serial("id").primaryKey(),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    pitch: text("pitch").notNull(),
    active: boolean("active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().default(sql`now()`),
  },
  (t) => [uniqueIndex("landing_tests_slug_idx").on(t.slug)],
);

export type LandingTest = typeof landingTests.$inferSelect;

/** Waitlist sign-ups: the email is the only personal data stored (H33). */
export const landingSignups = pgTable(
  "landing_signups",
  {
    id: serial("id").primaryKey(),
    testId: integer("test_id")
      .notNull()
      .references(() => landingTests.id, { onDelete: "cascade" }),
    email: text("email").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().default(sql`now()`),
  },
  (t) => [uniqueIndex("landing_signups_test_email_idx").on(t.testId, t.email)],
);

/** One row per page view: just a counter, no IP and no user agent (H33). */
export const landingVisits = pgTable(
  "landing_visits",
  {
    id: serial("id").primaryKey(),
    testId: integer("test_id")
      .notNull()
      .references(() => landingTests.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().default(sql`now()`),
  },
  (t) => [index("landing_visits_test_idx").on(t.testId)],
);
