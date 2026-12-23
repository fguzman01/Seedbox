import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";
import type { AgentStats } from "../src/lib/agent-stats";

// Load .env when present; in a Claude Code environment the variables come from its settings.
try {
  process.loadEnvFile(".env");
} catch {}

/**
 * Client for the analyst API (H9, ADR-0008), used by the seedbox-analyst skill:
 *
 *   npm run agent -- status
 *   npm run agent -- work extract|cluster|assess [--limit N]   → writes .agent/<kind>.work.json
 *   npm run agent -- work shortlist [--limit N] [--exclude 1,2] [--minNonTech N]                 → .agent/shortlist.work.json (read-only, H19)
 *   npm run agent -- stats [--days N]                           → .agent/stats.work.json (read-only counts per source and vertical, H25; assessment and analyst days, H28)
 *   npm run agent -- submit extract|cluster|assess <file>      → posts the results file
 *   npm run agent -- landing-test create <slug> <title> <pitch> → creates a public waitlist page /prueba/<slug> (H33)
 */

const KINDS = ["extract", "cluster", "assess"];
const WORK_DIR = ".agent";

function usage(): never {
  console.error("Usage: npm run agent -- status | stats [--days N] | work <extract|cluster|assess|shortlist> [--limit N] | submit <kind> <file> | landing-test create <slug> <title> <pitch>");
  process.exit(2);
}

async function call(pathAndQuery: string, init?: RequestInit) {
  const base = process.env.SEEDBOX_URL?.replace(/\/$/, "");
  if (!base) throw new Error("SEEDBOX_URL is not set (e.g. https://your-app.up.railway.app)");
  const headers = new Headers(init?.headers);
  const token = process.env.SEEDBOX_AGENT_TOKEN;
  // Without a token here, a network proxy may inject X-Seedbox-Agent-Token instead.
  if (token) headers.set("X-Seedbox-Agent-Token", token);
  const res = await fetch(`${base}${pathAndQuery}`, { ...init, headers });
  const text = await res.text();
  let body: unknown = text;
  try {
    body = JSON.parse(text);
  } catch {}
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}: ${JSON.stringify(body)}`);
  return body as Record<string, unknown>;
}

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      limit: { type: "string" },
      days: { type: "string" },
      exclude: { type: "string" },
      minNonTech: { type: "string" },
      model: { type: "string", default: process.env.SEEDBOX_AGENT_MODEL ?? "claude-code" },
    },
  });
  const [command, kind, file] = positionals;

  if (command === "status") {
    console.log(JSON.stringify(await call("/api/agent/work?kind=status"), null, 2));
    return;
  }

  if (command === "stats") {
    const query = new URLSearchParams({ kind: "stats" });
    if (values.days) query.set("days", values.days);
    const stats = (await call(`/api/agent/work?${query}`)) as unknown as AgentStats;
    await mkdir(WORK_DIR, { recursive: true });
    const out = path.join(WORK_DIR, "stats.work.json");
    await writeFile(out, JSON.stringify(stats, null, 2) + "\n");
    console.log(`stats for the last ${String(stats.days)} day(s) written to ${out}`);
    console.log(
      `assessed ${String(stats.assessment.assessed)}, pending ${String(stats.assessment.pending)}; ` +
        `days without analyst run: ${String(stats.analystActivity.daysWithoutRun.length)}`,
    );
    return;
  }

  if (command === "work") {
    if (kind !== "shortlist" && !KINDS.includes(kind)) usage();
    const query = new URLSearchParams({ kind });
    if (values.limit) query.set("limit", values.limit);
    if (values.exclude && kind === "shortlist") query.set("exclude", values.exclude);
    if (values.minNonTech && kind === "shortlist") query.set("minNonTech", values.minNonTech);
    const work = await call(`/api/agent/work?${query}`);
    await mkdir(WORK_DIR, { recursive: true });
    const out = path.join(WORK_DIR, `${kind}.work.json`);
    await writeFile(out, JSON.stringify(work, null, 2) + "\n");
    const items = (work.items ?? work.pains ?? []) as unknown[];
    console.log(`${items.length} ${kind} item(s) written to ${out}`);
    const shortfall = Number((work.quota as { shortfall?: number } | undefined)?.shortfall ?? 0);
    if (shortfall > 0) console.log(`non-tech quota short by ${shortfall}: the input is still biased toward devtools`);
    return;
  }

  if (command === "landing-test") {
    const [, , slug, title, pitch] = positionals;
    if (kind !== "create" || !slug || !title || !pitch) usage();
    const created = await call("/api/agent/landing-tests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, title, pitch }),
    });
    console.log(`created ${String(created.path)}`);
    return;
  }

  if (command === "submit") {
    if (!KINDS.includes(kind) || !file) usage();
    const results = JSON.parse(await readFile(file, "utf8"));
    const payload = { ...results, kind, model: values.model };
    const summary = await call("/api/agent/results", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    console.log(JSON.stringify(summary, null, 2));
    return;
  }

  usage();
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
