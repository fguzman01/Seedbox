import type { TestStats } from "@/lib/landing-tests";

const percent = new Intl.NumberFormat("es-CL", { style: "percent", maximumFractionDigits: 1 });

/** Visits and sign-ups of each public waitlist page (H33). */
export function LandingTestsSection({ tests }: { tests: TestStats[] }) {
  return (
    <section className="mb-10" aria-labelledby="landing-tests">
      <h2 id="landing-tests" className="mb-4 text-lg font-semibold">
        Pruebas
      </h2>
      {tests.length === 0 ? (
        <p className="rounded-xl border border-dashed border-zinc-800 p-4 text-sm text-zinc-400">
          Aún no hay pruebas. Crea una con <code className="text-zinc-200">npm run agent -- landing-test create</code>.
        </p>
      ) : (
        <table className="w-full text-left text-sm">
          <thead className="text-zinc-500">
            <tr>
              <th className="py-2 pr-4 font-medium">Prueba</th>
              <th className="py-2 pr-4 text-right font-medium">Visitas</th>
              <th className="py-2 pr-4 text-right font-medium">Inscritos</th>
              <th className="py-2 text-right font-medium">Conversión</th>
            </tr>
          </thead>
          <tbody>
            {tests.map((t) => (
              <tr key={t.slug} className="border-t border-zinc-800">
                <td className="py-2 pr-4">
                  <a href={`/prueba/${t.slug}`} className="text-zinc-200 underline hover:text-white">
                    {t.title}
                  </a>
                  {!t.active && <span className="ml-2 text-zinc-500">(inactiva)</span>}
                </td>
                <td className="py-2 pr-4 text-right tabular-nums">{t.visits}</td>
                <td className="py-2 pr-4 text-right tabular-nums">{t.signups}</td>
                <td className="py-2 text-right tabular-nums">{percent.format(t.conversion)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
