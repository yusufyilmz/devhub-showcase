import { z } from "zod";

import { proposeInterviewPrep } from "@shared/assistant/jobs";
import { premiumAiConfigured, runBilledOperation } from "@shared/billing/server";
import { ProfileAccessError } from "@shared/lib/services/profile";
import { allowStudioAssistant } from "@shared/lib/services/rate-limits";

import { requireWorkspace } from "@/features/auth/get-auth";

const maxRequestBytes = 75_000;
const providerTimeoutMs = 45_000;

const requestSchema = z.object({
  evidence: z
    .array(z.object({ facts: z.array(z.string().max(500)).max(8), title: z.string().max(400) }))
    .min(1)
    .max(10),
  job: z.string().trim().min(1).max(20_000),
  requestId: z.uuid(),
});

export type InterviewPrepResult =
  | { ok: true; prep: Awaited<ReturnType<typeof proposeInterviewPrep>> }
  | { ok: false; error: string; status: number };

/** Interview prep from a job description and the owner's selected CV evidence. Nothing is saved. */
export async function prepareInterview(input: unknown): Promise<InterviewPrepResult> {
  try {
    const { readProfile, user } = await requireWorkspace();
    const snapshot = await readProfile();
    if (!snapshot?.id) throw new ProfileAccessError();
    if (!premiumAiConfigured())
      return { error: "Interview prep is unavailable.", ok: false, status: 503 };
    if (JSON.stringify(input)?.length > maxRequestBytes)
      return { error: "Choose less CV evidence and try again.", ok: false, status: 413 };
    const { requestId, ...context } = requestSchema.parse(input);
    if (!(await allowStudioAssistant(user.id)))
      return { error: "Assistant attempt limit reached.", ok: false, status: 429 };
    const prep = await runBilledOperation(
      {
        accountId: user.id,
        feature: "studio_assistant",
        profileId: snapshot.id,
        requestId,
        signal: AbortSignal.timeout(providerTimeoutMs),
      },
      () => proposeInterviewPrep(context, AbortSignal.timeout(providerTimeoutMs)),
    );
    return { ok: true, prep };
  } catch (error) {
    return failure(error);
  }
}

function failure(error: unknown): InterviewPrepResult {
  if (error instanceof ProfileAccessError)
    return { error: "Sign in to prepare for an interview.", ok: false, status: 403 };
  if (error instanceof z.ZodError || error instanceof SyntaxError)
    return { error: "Enter a job description and select CV evidence.", ok: false, status: 400 };
  if (error instanceof RangeError)
    return { error: "Choose less CV evidence and try again.", ok: false, status: 413 };
  return {
    error: "Interview prep is unavailable or your Pro allowance is exhausted.",
    ok: false,
    status: 503,
  };
}
