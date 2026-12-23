"use server";

import { getDb } from "@/lib/db/client";
import { addSignup } from "@/lib/landing-tests";

export type SignupState = { status: "idle" | "ok" | "duplicate" | "invalid" | "inactive" };

/**
 * Public on purpose (H33): it can only add an email to an active waitlist, so it does not ask for
 * write credentials like the other actions. Bound to the slug and used with useActionState.
 */
export async function joinWaitlist(slug: string, _previous: SignupState, formData: FormData): Promise<SignupState> {
  const status = await addSignup(getDb(), slug, formData.get("email"));
  return { status };
}
