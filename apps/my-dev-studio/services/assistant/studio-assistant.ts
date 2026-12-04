import { ZodError } from "zod";

import { PortfolioEditModel } from "@shared/assistant";
import { runPremiumOperation } from "@shared/billing";
import {
  type BillingClient,
  BillingRepository,
  billingServiceClient,
  PremiumUsageRepository,
  premiumAiConfigured,
} from "@shared/billing/server";
import { allowStudioAssistant } from "@shared/lib/cache";
import { ProfileAccessError, ProfileConflictError } from "@shared/lib/profile";
import {
  aiEditRequestSchema,
  buildOwnerPortfolioKnowledge,
  serializeAiEditContext,
} from "@shared/lib/profiles";

import { requireWorkspace } from "@/services/admin/get-auth";

const maxRequestBytes = 250_000;
const providerTimeoutMs = 45_000;

type AssistantFailure = { ok: false; error: string; status: number };

export type AssistantStatusResult =
  | { ok: true; enabled: boolean; limit: number; usage: number }
  | AssistantFailure;

export type AssistantProposalResult =
  | { ok: true; proposal: unknown; revision: number }
  | AssistantFailure;

async function workspace() {
  const result = await requireWorkspace();
  const snapshot = await result.repository.read();
  if (!snapshot?.id) throw new ProfileAccessError();
  return { ...result, snapshot };
}

/** Whether the owner's assigned Pro profile can use the studio assistant now. */
export async function assistantStatus(): Promise<AssistantStatusResult> {
  try {
    const { client, user, snapshot } = await workspace();
    const billing = await new BillingRepository(client as unknown as BillingClient).summary(
      user.id,
    );
    return {
      enabled:
        premiumAiConfigured() &&
        billing.plan === "pro" &&
        billing.assignedProfileId === snapshot.id &&
        billing.limits.studio_assistant > billing.usage.studio_assistant,
      limit: billing.limits.studio_assistant,
      ok: true,
      usage: billing.usage.studio_assistant,
    };
  } catch (error) {
    return failure(error);
  }
}

/**
 * Proposes edits to the owner's draft. Nothing is saved here; the owner reviews the proposal in the
 * editor. Identity, the profile id and the revision all come from the verified workspace.
 */
export async function proposeStudioEdit(input: unknown): Promise<AssistantProposalResult> {
  try {
    const { user, snapshot, repository, service, client } = await workspace();
    if (!premiumAiConfigured()) throw new Error("Unavailable");
    if (JSON.stringify(input)?.length > maxRequestBytes) throw new RangeError("Too large");
    const request = aiEditRequestSchema.parse(input);
    if (request.profileId !== snapshot.id) throw new ProfileAccessError();
    if (request.revision !== snapshot.revision) throw new ProfileConflictError();
    serializeAiEditContext(request.draft);
    const billing = await new BillingRepository(client as unknown as BillingClient).summary(
      user.id,
    );
    if (
      billing.plan !== "pro" ||
      billing.assignedProfileId !== snapshot.id ||
      billing.usage.studio_assistant >= billing.limits.studio_assistant
    )
      throw new Error("Premium access unavailable.");
    if (!(await allowStudioAssistant(user.id)))
      return {
        error: "Assistant request limit reached. Please try later.",
        ok: false,
        status: 429,
      };
    const signal = AbortSignal.timeout(providerTimeoutMs);
    const usage = new PremiumUsageRepository(billingServiceClient() as unknown as BillingClient);
    const proposal = await runPremiumOperation(
      usage,
      {
        accountId: user.id,
        feature: "studio_assistant",
        profileId: snapshot.id,
        requestId: request.requestId,
        signal,
      },
      () =>
        new PortfolioEditModel().propose(
          buildOwnerPortfolioKnowledge({ ...snapshot, profile: request.draft }),
          request.message,
          signal,
          request.task,
        ),
    );
    await service.requireOwner(user.id);
    const latest = await repository.read();
    if (!latest || latest.revision !== snapshot.revision) throw new ProfileConflictError();
    return { ok: true, proposal, revision: snapshot.revision };
  } catch (error) {
    return failure(error);
  }
}

function failure(error: unknown): AssistantFailure {
  if (error instanceof RangeError)
    return { error: "Draft too large for the assistant.", ok: false, status: 413 };
  if (error instanceof ProfileAccessError)
    return { error: "Only the owner can use this assistant.", ok: false, status: 403 };
  if (error instanceof ProfileConflictError)
    return { error: error.message, ok: false, status: 409 };
  if (error instanceof ZodError || error instanceof SyntaxError)
    return {
      error: "Invalid draft or proposal. Check your details and try again.",
      ok: false,
      status: 400,
    };
  return {
    error: "Assistant unavailable or Pro allowance exhausted. Your draft has not been changed.",
    ok: false,
    status: 503,
  };
}
