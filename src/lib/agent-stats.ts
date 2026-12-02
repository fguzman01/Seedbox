import { countDistinct, eq, gte } from "drizzle-orm";
import { dueCondition } from "./assess";
import type { Database } from "./db/client";
import { agentDeliveries, opportunities, pains, signals } from "./db/schema";
import type { Vertical } from "./pains";
import { DEV_VERTICAL, getLastIngestRuns, getPainCounts, getSignalCounts, MIX_DAYS, mixWindowStart, buildSourceMix, type SourceMix } from "./source-mix";
import { getShortlist } from "./shortlist";
import { SOURCE_IDS } from "./sources";

/**
 * Radar numbers for the agents (H25): the same counts the /activity view (H14) shows, readable
 * through the agent API. Only counts, percentages and dates: no post text, no author names.
 */

export const STATS_MAX_DAYS = 365;

/** Clamps the `days` query value to 1..365; the default is the H14 window. */
export function clampStatsDays(raw: string | null | undefined): number {
  const n = Number(raw);
  if (raw == null || raw === "" || !Number.isInteger(n) || n < 1) return MIX_DAYS;
  return Math.min(STATS_MAX_DAYS, n);
}

/** Same zone the /activity view uses for its dates. */
export const STATS_TIME_ZONE = "America/Santiago";

const dayFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone: STATS_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** Calendar date (YYYY-MM-DD) of an instant in the Santiago zone. */
export function localDate(date: Date): string {
  return dayFormat.format(date);
}

/** The last `days` calendar dates ending at today's, oldest first (calendar math, safe across DST). */
export function windowDates(now: Date, days: number): string[] {
  const [y, m, d] = localDate(now).split("-").map(Number);
  return Array.from({ length: days }, (_, i) =>
    new Date(Date.UTC(y, m - 1, d - (days - 1 - i))).toISOString().slice(0, 10),
  );
}

export interface AnalystDay {
  date: string;
  deliveries: number;
  accepted: number;
}

/**
 * Analyst activity per calendar day of the window. A day without a run is a complete day with no
 * delivery at all (any kind); today never counts, the analyst may not have run yet (H28).
 */
export function buildAnalystActivity(
  deliveries: { receivedAt: Date; accepted: number }[],
  now: Date,
  days: number,
): { days: AnalystDay[]; daysWithoutRun: string[] } {
  const byDate = new Map<string, AnalystDay>();
  for (const date of windowDates(now, days)) byDate.set(date, { date, deliveries: 0, accepted: 0 });
  for (const delivery of deliveries) {
    const day = byDate.get(localDate(delivery.receivedAt));
    if (!day) continue;
    day.deliveries++;
    day.accepted += delivery.accepted;
  }
  const list = [...byDate.values()];
  const today = localDate(now);
  return { days: list, daysWithoutRun: list.filter((d) => d.deliveries === 0 && d.date !== today).map((d) => d.date) };
}

export interface AgentStats {
  days: number;
  since: string;
  generatedAt: string;
  posts: { ingested: number; pains: number };
  sources: SourceMix[];
  painsByVertical: { vertical: Vertical; pains: number; percent: number }[];
  devPains: { vertical: Vertical; pains: number; percent: number | null };
  opportunitiesByVertical: { vertical: Vertical; opportunities: number }[];
  shortlist: { size: number; distinctAuthors: number[] };
  /** Assessed in the window and pending, counted in full (no assess batch cap). */
  assessment: { assessed: number; pending: number };
  analystActivity: { days: AnalystDay[]; daysWithoutRun: string[] };
}

export async function getAgentStats(db: Database, days = MIX_DAYS, now = new Date()): Promise<AgentStats> {
  const since = mixWindowStart(now, days);
  const [signalRows, painRows, lastRuns, oppRows, shortlist, [assessed], [pending], deliveryRows] = await Promise.all([
    getSignalCounts(db, since),
    getPainCounts(db, since),
    getLastIngestRuns(db),
    db
      .select({ vertical: pains.vertical, opportunities: countDistinct(pains.opportunityId) })
      .from(pains)
      .innerJoin(opportunities, eq(pains.opportunityId, opportunities.id))
      .where(gte(opportunities.createdAt, since))
      .groupBy(pains.vertical),
    getShortlist(db).then((result) => result.items),
    db.select({ n: countDistinct(opportunities.id) }).from(opportunities).where(gte(opportunities.assessedAt, since)),
    // Same rule as getDueOpportunities: only opportunities that have evidence, never capped.
    db
      .select({ n: countDistinct(opportunities.id) })
      .from(opportunities)
      .innerJoin(pains, eq(pains.opportunityId, opportunities.id))
      .innerJoin(signals, eq(pains.signalId, signals.id))
      .where(dueCondition(now)),
    // One extra day back so the oldest calendar day of the window is complete.
    db
      .select({ receivedAt: agentDeliveries.receivedAt, accepted: agentDeliveries.accepted })
      .from(agentDeliveries)
      .where(gte(agentDeliveries.receivedAt, mixWindowStart(now, days + 1))),
  ]);
  const mix = buildSourceMix({ knownSources: SOURCE_IDS, signalRows, painRows, lastRuns, days });

  const byVertical = new Map<Vertical, number>();
  for (const row of painRows) byVertical.set(row.vertical, (byVertical.get(row.vertical) ?? 0) + row.pains);
  const total = mix.pains;
  const painsByVertical = [...byVertical.entries()]
    .sort(([a, x], [b, y]) => y - x || a.localeCompare(b))
    .map(([vertical, n]) => ({ vertical, pains: n, percent: total > 0 ? Math.round((n / total) * 100) : 0 }));
  const dev = byVertical.get(DEV_VERTICAL) ?? 0;

  return {
    days,
    since: since.toISOString(),
    generatedAt: now.toISOString(),
    posts: { ingested: mix.ingested, pains: mix.pains },
    sources: mix.sources,
    painsByVertical,
    devPains: { vertical: DEV_VERTICAL, pains: dev, percent: total > 0 ? Math.round((dev / total) * 100) : null },
    opportunitiesByVertical: oppRows
      .map((r) => ({ vertical: r.vertical, opportunities: Number(r.opportunities) }))
      .sort((a, b) => b.opportunities - a.opportunities || a.vertical.localeCompare(b.vertical)),
    shortlist: { size: shortlist.length, distinctAuthors: shortlist.map((s) => s.authorCount) },
    assessment: { assessed: Number(assessed.n), pending: Number(pending.n) },
    analystActivity: buildAnalystActivity(deliveryRows, now, days),
  };
}
