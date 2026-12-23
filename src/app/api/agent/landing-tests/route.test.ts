import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("next/server", () => ({ connection: async () => {} }));

const { POST } = await import("./route");

const post = (body: string, headers: Record<string, string> = {}) =>
  POST(new Request("http://x/api/agent/landing-tests", { method: "POST", body, headers }));

describe("POST /api/agent/landing-tests (H33)", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("is disabled without SEEDBOX_AGENT_TOKEN", async () => {
    vi.stubEnv("SEEDBOX_AGENT_TOKEN", "");
    expect((await post("{}")).status).toBe(404);
  });

  it("rejects a wrong token", async () => {
    vi.stubEnv("SEEDBOX_AGENT_TOKEN", "tok");
    expect((await post("{}", { "x-seedbox-agent-token": "nope" })).status).toBe(401);
  });

  it("rejects a body that is not JSON", async () => {
    vi.stubEnv("SEEDBOX_AGENT_TOKEN", "tok");
    expect((await post("no json", { "x-seedbox-agent-token": "tok" })).status).toBe(400);
  });
});
