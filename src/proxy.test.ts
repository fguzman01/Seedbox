import { describe, expect, it } from "vitest";
import { config } from "./proxy";

// Next.js compiles the matcher as a path-to-regexp pattern; the `(...)` group is a plain regex.
const matcher = new RegExp(`^${config.matcher[0].replace(/^\/\(/, "/(")}$`);

describe("proxy matcher", () => {
  it("leaves the public waitlist pages and the agent API outside Basic Auth (H33)", () => {
    expect(matcher.test("/prueba/facturas")).toBe(false);
    expect(matcher.test("/api/agent/work")).toBe(false);
  });

  it("keeps the rest of the site protected", () => {
    for (const path of ["/", "/activity", "/opportunities/3", "/pruebas", "/api/other"]) {
      expect(matcher.test(path), path).toBe(true);
    }
  });
});
