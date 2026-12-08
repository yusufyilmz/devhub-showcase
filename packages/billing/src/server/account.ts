import { ZodError, z } from "zod";

import { AuthAccessError, requireConfirmedUser } from "@shared/auth";
import { createClient as createServerClient } from "@shared/auth/server";

import { premiumAiConfigured } from "./premium-configuration";
import { type BillingClient, BillingRepository } from "./repository";

const assignment = z
  .object({
    chatEnabled: z.boolean().default(false),
    profileId: z.string().min(1).max(100).nullable(),
  })
  .strict();

async function session() {
  const client = await createServerClient();
  const user = await requireConfirmedUser(client);
  return { repository: new BillingRepository(client as unknown as BillingClient), user };
}

function failure(error: unknown) {
  if (error instanceof AuthAccessError)
    return { error: "Sign in to access billing.", ok: false as const };
  if (error instanceof ZodError || error instanceof SyntaxError)
    return { error: "Invalid assignment.", ok: false as const };
  return { error: "Billing unavailable or assignment denied.", ok: false as const };
}

/** The signed-in owner's plan, usage and assignment. The account identity comes from the session only. */
export async function readBillingSummary() {
  try {
    const { user, repository } = await session();
    return {
      ok: true as const,
      summary: { ...(await repository.summary(user.id)), aiConfigured: premiumAiConfigured() },
    };
  } catch (error) {
    return failure(error);
  }
}

/** Assigns Pro to one of the owner's profiles. Strict input; the limit matches the former route. */
export async function assignBillingProfile(input: unknown) {
  try {
    if (JSON.stringify(input).length > 1024)
      return { error: "Request too large.", ok: false as const };
    const parsed = assignment.parse(input);
    const { user, repository } = await session();
    await repository.assign(user.id, parsed.profileId, parsed.chatEnabled);
    return { ok: true as const };
  } catch (error) {
    return failure(error);
  }
}
