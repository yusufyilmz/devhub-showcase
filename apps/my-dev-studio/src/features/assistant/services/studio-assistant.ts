import { ZodError } from "zod";

import { PortfolioEditModel } from "@internal/assistant/studio";
import { ProfileAccessError, ProfileConflictError } from "@internal/lib/services/profile";
import { freeChatAllowance } from "@internal/lib/services/rate-limits";
import {
  aiEditRequestSchema,
  buildOwnerPortfolioKnowledge,
  serializeAiEditContext,
} from "@internal/types";

import {
  runStudioOperation,
  StudioAttemptLimit,
} from "@/features/assistant/services/studio-operation";
import { requireWorkspace } from "@/features/auth/services/get-auth";
import { premiumAiConfigured, readAccountBillingSummary } from "@/features/billing/services/server";

const maxRequestBytes = 250_000;
const providerTimeoutMs = 45_000;

type AssistantFailure = { ok: false; error: string; status: number };

export type AssistantStatusResult =
  | {
      ok: true;
      enabled: boolean;
      limit: number;
      usage: number;
      canEdit?: boolean;
      freeRemaining?: number;
    }
  | AssistantFailure;

export type AssistantProposalResult =
  | { ok: true; proposal: unknown; revision: number }
  | AssistantFailure;

async function workspace() {
  const result = await requireWorkspace();
  const snapshot = await result.readProfile();
  if (!snapshot?.id) throw new ProfileAccessError();
  return { ...result, snapshot };
}

/** Whether the owner's assigned Pro profile can use the studio assistant now. */
export async function assistantStatus(includeFree = false): Promise<AssistantStatusResult> {
  try {
    const { user, snapshot } = await workspace();
    const billing = await readAccountBillingSummary(user.id);
    const freeRemaining =
      includeFree && billing.plan === "free" ? await freeChatAllowance(user.id, "read") : undefined;
    const canEdit =
      billing.plan === "pro" &&
      billing.assignedProfileId === snapshot.id &&
      billing.limits.studio_assistant > billing.usage.studio_assistant;
    return {
      ...(includeFree && { canEdit }),
      ...(freeRemaining !== undefined && { freeRemaining }),
      enabled: canEdit && premiumAiConfigured(),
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
    const { user, snapshot, readProfile, service } = await workspace();
    if (!premiumAiConfigured()) throw new Error("Unavailable");
    if (JSON.stringify(input)?.length > maxRequestBytes) throw new RangeError("Too large");
    const request = aiEditRequestSchema.parse(input);
    if (request.profileId !== snapshot.id) throw new ProfileAccessError();
    if (request.revision !== snapshot.revision) throw new ProfileConflictError();
    serializeAiEditContext(request.draft);
    const billing = await readAccountBillingSummary(user.id);
    if (
      billing.plan !== "pro" ||
      billing.assignedProfileId !== snapshot.id ||
      billing.usage.studio_assistant >= billing.limits.studio_assistant
    )
      throw new Error("Premium access unavailable.");
    const signal = AbortSignal.timeout(providerTimeoutMs);
    const proposal = await runStudioOperation(
      {
        accountId: user.id,
        requestId: request.requestId,
        resourceId: snapshot.id,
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
    const latest = await readProfile();
    if (!latest || latest.revision !== snapshot.revision) throw new ProfileConflictError();
    return { ok: true, proposal, revision: snapshot.revision };
  } catch (error) {
    return failure(error);
  }
}

function failure(error: unknown): AssistantFailure {
  if (error instanceof StudioAttemptLimit)
    return { error: "Assistant request limit reached. Please try later.", ok: false, status: 429 };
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
