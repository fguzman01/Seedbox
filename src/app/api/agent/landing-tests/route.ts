import { connection } from "next/server";
import { ZodError } from "zod";
import { getDb } from "@/lib/db/client";
import { createTest } from "@/lib/landing-tests";
import { rejectUnauthorized } from "../guard";

/** POST /api/agent/landing-tests with { slug, title, pitch }: creates a waitlist page (H33). */
export async function POST(request: Request) {
  await connection();
  const rejected = rejectUnauthorized(request);
  if (rejected) return rejected;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "body must be JSON" }, { status: 400 });
  }
  try {
    const created = await createTest(getDb(), body);
    if (!created) return Response.json({ error: "slug already exists" }, { status: 409 });
    return Response.json({ slug: created.slug, path: `/prueba/${created.slug}` }, { status: 201 });
  } catch (err) {
    if (err instanceof ZodError) {
      const issues = err.issues.map((i) => `${i.path.join(".")}: ${i.message}`);
      return Response.json({ error: "invalid test", issues }, { status: 400 });
    }
    throw err;
  }
}
