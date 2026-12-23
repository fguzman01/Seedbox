import { connection } from "next/server";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getDb } from "@/lib/db/client";
import { getTest, recordVisit } from "@/lib/landing-tests";
import { SignupForm } from "./signup-form";

/** Public waitlist page for one idea (H33); outside Basic Auth, see src/proxy.ts. */
export default function LandingTestPage({ params }: PageProps<"/prueba/[slug]">) {
  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-4 py-16 sm:py-24">
      <Suspense fallback={<p className="text-zinc-500">Cargando…</p>}>
        <LandingTest params={params} />
      </Suspense>
    </main>
  );
}

async function LandingTest({ params }: Pick<PageProps<"/prueba/[slug]">, "params">) {
  await connection();
  const { slug } = await params;
  if (!process.env.DATABASE_URL) notFound();
  const db = getDb();
  const test = await getTest(db, slug);
  if (!test) notFound();
  await recordVisit(db, test.id);
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">{test.title}</h1>
      <p className="mt-4 whitespace-pre-line text-lg text-zinc-300">{test.pitch}</p>
      <SignupForm slug={test.slug} />
      <p className="mt-6 text-xs text-zinc-500">Sólo guardamos tu correo, para avisarte de esta prueba. Nada más.</p>
    </>
  );
}
