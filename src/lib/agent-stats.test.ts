import { describe, expect, it } from "vitest";
import { buildAnalystActivity, clampStatsDays, getAgentStats, localDate, windowDates } from "./agent-stats";
import { agentDeliveries, opportunities, pains, signals } from "./db/schema";
import { testDatabaseUrl, useTestDb } from "./test-db";

describe("clampStatsDays", () => {
  it("defaults to 30 and caps at 365", () => {
    expect(clampStatsDays(null)).toBe(30);
    expect(clampStatsDays("")).toBe(30);
    expect(clampStatsDays("abc")).toBe(30);
    expect(clampStatsDays("0")).toBe(30);
    expect(clampStatsDays("7")).toBe(7);
    expect(clampStatsDays("9999")).toBe(365);
  });
});

describe("analyst activity by day", () => {
  const now = new Date("2026-11-16T15:00:00Z"); // 12:00 in Santiago (UTC-3), Monday

  it("lists the last calendar dates ending today", () => {
    expect(windowDates(now, 3)).toEqual(["2026-11-14", "2026-11-15", "2026-11-16"]);
    expect(localDate(new Date("2026-11-16T02:00:00Z"))).toBe("2026-11-15");
  });

  it("flags complete days without deliveries and never today", () => {
    const result = buildAnalystActivity(
      [
        { receivedAt: new Date("2026-11-14T12:00:00Z"), accepted: 5 },
        { receivedAt: new Date("2026-11-14T13:00:00Z"), accepted: 2 },
        { receivedAt: new Date("2026-11-16T02:00:00Z"), accepted: 1 }, // 23:00 on the 15th in Santiago
      ],
      now,
      4,
    );
    expect(result.days).toEqual([
      { date: "2026-11-13", deliveries: 0, accepted: 0 },
      { date: "2026-11-14", deliveries: 2, accepted: 7 },
      { date: "2026-11-15", deliveries: 1, accepted: 1 },
      { date: "2026-11-16", deliveries: 0, accepted: 0 },
    ]);
    expect(result.daysWithoutRun).toEqual(["2026-11-13"]);
  });
});

describe.skipIf(!testDatabaseUrl)("getAgentStats (database)", () => {
  const db = useTestDb();
  const now = new Date("2026-11-16T12:00:00Z");
  const daysAgo = (n: number) => new Date(now.getTime() - n * 86_400_000);

  async function signal(
    id: string,
    source: string,
    status: "pending" | "processed" | "discarded",
    fetchedAt: Date,
    author: string | null,
    metadata: Record<string, unknown> = {},
  ) {
    const [row] = await db
      .insert(signals)
      .values({
        source,
        externalId: id,
        url: `https://example.com/${id}`,
        title: "SECRET TITLE",
        body: "SECRET BODY",
        author,
        publishedAt: fetchedAt,
        fetchedAt,
        status,
        metadata,
        processedAt: status === "pending" ? null : fetchedAt,
      })
      .returning();
    return row;
  }

  async function pain(signalId: number, vertical: "devtools" | "freelance", opportunityId: number | null, createdAt: Date) {
    await db.insert(pains).values({
      signalId,
      opportunityId,
      description: "SECRET DESCRIPTION",
      persona: "p",
      quote: "SECRET QUOTE",
      vertical,
      intensity: "high",
      willingnessToPay: "explicit",
      model: "m",
      createdAt,
    });
  }

  it("counts per source, vertical, devtools and shortlist authors inside the window, without any text", async () => {
    const hn = await signal("hn1", "hackernews", "processed", daysAgo(2), "alice");
    const hnOld = await signal("hn-old", "hackernews", "processed", daysAgo(60), "bob");
    const rd = await signal("rd1", "reddit", "processed", daysAgo(3), "carol", { subreddit: "SaaS" });
    await signal("rd2", "reddit", "discarded", daysAgo(3), "dave", { subreddit: "SaaS" });
    await signal("rd3", "reddit", "pending", daysAgo(1), "erin", { subreddit: "SaaS" });

    const [opp] = await db
      .insert(opportunities)
      .values({
        title: "SECRET OPP",
        summary: "SECRET SUMMARY",
        model: "m",
        competitionScore: 8,
        buildabilityScore: 8,
        createdAt: daysAgo(2),
      })
      .returning();
    const second = await signal("hn2", "hackernews", "processed", daysAgo(2), "frank");
    await pain(hn.id, "devtools", opp.id, daysAgo(2));
    await pain(second.id, "devtools", opp.id, daysAgo(2));
    await pain(rd.id, "freelance", null, daysAgo(3));
    await pain(hnOld.id, "freelance", null, daysAgo(60));

    const stats = await getAgentStats(db, 30, now);

    expect(stats.days).toBe(30);
    expect(stats.posts).toEqual({ ingested: 5, pains: 3 });
    const hnStats = stats.sources.find((s) => s.source === "hackernews")!;
    expect(hnStats).toMatchObject({ ingested: 2, processed: 2, discarded: 0, pains: 2, devPercent: 100 });
    const rdStats = stats.sources.find((s) => s.source === "reddit")!;
    expect(rdStats).toMatchObject({ ingested: 3, processed: 2, discarded: 1, pains: 1, devPercent: 0 });
    expect(rdStats.feeds[0]).toMatchObject({ feed: "SaaS", ingested: 3, discarded: 1 });
    expect(stats.painsByVertical).toEqual([
      { vertical: "devtools", pains: 2, percent: 67 },
      { vertical: "freelance", pains: 1, percent: 33 },
    ]);
    expect(stats.devPains).toEqual({ vertical: "devtools", pains: 2, percent: 67 });
    expect(stats.opportunitiesByVertical).toEqual([{ vertical: "devtools", opportunities: 1 }]);
    expect(stats.shortlist).toEqual({ size: 1, distinctAuthors: [2] });

    const json = JSON.stringify(stats);
    for (const text of ["SECRET", "alice", "bob", "carol", "frank", "example.com"]) expect(json).not.toContain(text);
  });

  it("widens the window with more days", async () => {
    const old = await signal("old", "hackernews", "processed", daysAgo(60), "bob");
    await pain(old.id, "freelance", null, daysAgo(60));
    expect((await getAgentStats(db, 30, now)).posts).toEqual({ ingested: 0, pains: 0 });
    expect((await getAgentStats(db, 90, now)).posts).toEqual({ ingested: 1, pains: 1 });
  });

  it("counts assessed and pending in full, plus analyst days without a run", async () => {
    // 25 never-assessed with evidence (more than the assess batch cap of 20), 1 assessed
    // recently, 1 stale assessment (due again) and 1 without evidence (not due).
    const sig = await signal("a1", "hackernews", "processed", daysAgo(2), "alice");
    for (let i = 0; i < 25; i++) {
      const [o] = await db.insert(opportunities).values({ title: `o${i}`, summary: "s", model: "m", createdAt: daysAgo(1) }).returning();
      await pain(sig.id, "devtools", o.id, daysAgo(1));
    }
    const [recent] = await db.insert(opportunities).values({ title: "recent", summary: "s", model: "m", assessedAt: daysAgo(3) }).returning();
    const [stale] = await db.insert(opportunities).values({ title: "stale", summary: "s", model: "m", assessedAt: daysAgo(40) }).returning();
    await db.insert(opportunities).values({ title: "bare", summary: "s", model: "m" });
    await pain(sig.id, "devtools", recent.id, daysAgo(1));
    await pain(sig.id, "devtools", stale.id, daysAgo(1));

    // now is 08:00 in Santiago on 11-16: deliveries on 11-15, 11-13 and 11-12; 11-14 has none.
    await db.insert(agentDeliveries).values([
      { kind: "extract", items: 3, accepted: 3, receivedAt: new Date("2026-11-15T12:00:00Z") },
      { kind: "assess", items: 2, accepted: 1, receivedAt: new Date("2026-11-15T13:00:00Z") },
      { kind: "cluster", items: 4, accepted: 4, receivedAt: new Date("2026-11-13T12:00:00Z") },
      { kind: "extract", items: 9, accepted: 9, receivedAt: new Date("2026-11-12T12:00:00Z") },
    ]);

    const stats = await getAgentStats(db, 4, new Date("2026-11-16T11:00:00Z"));

    expect(stats.assessment).toEqual({ assessed: 1, pending: 26 });
    expect(stats.analystActivity.days).toEqual([
      { date: "2026-11-13", deliveries: 1, accepted: 4 },
      { date: "2026-11-14", deliveries: 0, accepted: 0 },
      { date: "2026-11-15", deliveries: 2, accepted: 4 },
      { date: "2026-11-16", deliveries: 0, accepted: 0 },
    ]);
    expect(stats.analystActivity.daysWithoutRun).toEqual(["2026-11-14"]);
  });
});
