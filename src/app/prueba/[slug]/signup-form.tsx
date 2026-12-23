"use client";

import { useActionState } from "react";
import { joinWaitlist, type SignupState } from "./actions";

const MESSAGES: Record<SignupState["status"], string | null> = {
  idle: null,
  ok: "¡Listo! Te avisaremos cuando esté disponible.",
  duplicate: "Ese correo ya estaba en la lista. ¡Gracias!",
  invalid: "Escribe un correo válido.",
  inactive: "Esta prueba ya no está disponible.",
};

export function SignupForm({ slug }: { slug: string }) {
  const [state, action, pending] = useActionState<SignupState, FormData>(joinWaitlist.bind(null, slug), { status: "idle" });
  const message = MESSAGES[state.status];
  return (
    <form action={action} className="mt-8 flex flex-col gap-3 sm:flex-row">
      <input
        type="email"
        name="email"
        required
        maxLength={254}
        placeholder="tu@correo.com"
        aria-label="Correo"
        className="flex-1 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-zinc-100"
      />
      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-emerald-500 px-5 py-2 font-medium text-zinc-950 disabled:opacity-60"
      >
        Quiero que me avisen
      </button>
      {message && (
        <p role="status" className="text-sm text-zinc-300 sm:basis-full">
          {message}
        </p>
      )}
    </form>
  );
}
