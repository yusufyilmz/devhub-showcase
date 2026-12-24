import { z } from "zod";

import { answerStudioQuestion } from "@internal/assistant/studio";
import type { AssistantActions } from "@internal/assistant/studio/ui";
import { freeChatAllowance } from "@internal/lib/services/rate-limits";

import { readAccountBillingSummary } from "@/features/billing/services/server";

import { requireWorkspace } from "../../auth/services/get-auth";

const question = z.strictObject({
  message: z.string().trim().min(1).max(4000),
  profileId: z.string().min(1),
  requestId: z.uuid(),
});
export const answerFreeChat: NonNullable<AssistantActions["question"]> = async (input) => {
  const parsed = question.safeParse(input);
  if (!parsed.success || parsed.data.message.split(/\s+/u).length > 80)
    return { ok: false, reason: "oversize" };
  const { message, requestId, profileId } = parsed.data;
  try {
    const { user, readProfile } = await requireWorkspace();
    if (
      (await readProfile())?.id !== profileId ||
      (await readAccountBillingSummary(user.id)).plan !== "free"
    )
      return { ok: false, reason: "readOnly" };
    const started = Date.now();
    const reserved = await freeChatAllowance(user.id, "reserve", requestId, started);
    if (reserved < 0) return { ok: false, reason: reserved === -1 ? "limit" : "unavailable" };
    let text: string;
    try {
      text = (await answerStudioQuestion(message)).trim().split(/\s+/u).slice(0, 150).join(" ");
      if (!text) throw new Error("Empty reply");
    } catch {
      await freeChatAllowance(user.id, "release", requestId, started);
      return { ok: false, reason: "unavailable" };
    }
    const remaining = await freeChatAllowance(user.id, "commit", requestId, started);
    if (remaining >= 0) return { ok: true, remaining, text };
  } catch {
    // Fail closed on identity, allowance or provider errors.
  }
  return { ok: false, reason: "unavailable" };
};
