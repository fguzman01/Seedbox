import { describe, expect, it } from "vitest";
import { landingSignups, landingTests } from "./db/schema";
import { addSignup, createTest, getTest, recordVisit, statsByTest } from "./landing-tests";
import { testDatabaseUrl, useTestDb } from "./test-db";

describe.skipIf(!testDatabaseUrl)("landing tests (H33)", () => {
  const db = useTestDb();
  const make = (slug = "facturas") => createTest(db, { slug, title: "Facturas fáciles", pitch: "Factura en 1 minuto" });

  it("creates a test and rejects a bad slug or a repeated one", async () => {
    expect(await make()).toMatchObject({ slug: "facturas", active: true });
    expect(await make()).toBeNull();
    await expect(createTest(db, { slug: "Mala Url", title: "x", pitch: "y" })).rejects.toThrow();
  });

  it("stores a normalized email once per test", async () => {
    await make();
    await make("otra");
    expect(await addSignup(db, "facturas", "  Ana@Example.COM ")).toBe("ok");
    expect(await addSignup(db, "facturas", "ana@example.com")).toBe("duplicate");
    expect(await addSignup(db, "otra", "ana@example.com")).toBe("ok");
    const rows = await db.select().from(landingSignups);
    expect(rows.map((r) => r.email)).toEqual(["ana@example.com", "ana@example.com"]);
  });

  it("rejects invalid emails and inactive or unknown tests", async () => {
    await make();
    for (const bad of ["", "sin-arroba", "a@b", "a b@c.d", 42, null, `${"a".repeat(250)}@x.com`]) {
      expect(await addSignup(db, "facturas", bad)).toBe("invalid");
    }
    expect(await addSignup(db, "no-existe", "a@b.cl")).toBe("inactive");
    await db.update(landingTests).set({ active: false });
    expect(await getTest(db, "facturas")).toBeNull();
    expect(await addSignup(db, "facturas", "a@b.cl")).toBe("inactive");
  });

  it("counts visits, sign-ups and conversion per test", async () => {
    const a = (await make())!;
    await make("sin-datos");
    await recordVisit(db, a.id);
    await recordVisit(db, a.id);
    await recordVisit(db, a.id);
    await recordVisit(db, a.id);
    await addSignup(db, "facturas", "a@b.cl");
    expect(await statsByTest(db)).toEqual([
      { slug: "facturas", title: "Facturas fáciles", active: true, visits: 4, signups: 1, conversion: 0.25 },
      { slug: "sin-datos", title: "Facturas fáciles", active: true, visits: 0, signups: 0, conversion: 0 },
    ]);
  });
});
