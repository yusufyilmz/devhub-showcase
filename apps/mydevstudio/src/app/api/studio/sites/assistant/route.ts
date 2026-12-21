import { z } from "zod";

import { pageForgeAssistantTarget } from "@internal/pageforge/pages/assistant";
import { pageForgeIdSchema } from "@internal/types";
import { sameOrigin } from "@mydevstudio/services/auth";

import { pageForgeAssistantFailure } from "@/features/pageforge/assistant/assistant-error";

import { isPageForgeEnabled } from "../../../../../features/pageforge/access/builder-access";
import { generatePageForgeProposal } from "../../../../../features/pageforge/assistant/assistant";

export const maxDuration = 60;
const headers = { "Cache-Control": "private, no-store" };
const input = z.strictObject({
  action: z.literal("propose"),
  prompt: z.string().trim().min(1).max(4000),
  requestId: pageForgeIdSchema,
  target: pageForgeAssistantTarget.optional(),
});
const failure = (error: string, status: number) => Response.json({ error }, { headers, status });

async function readInput(request: Request) {
  // Allow JSON escaping of a 4,000-character prompt and the optional target.
  const reader = request.body?.getReader();
  if (!reader) throw new SyntaxError("Missing request");
  const chunks: Uint8Array[] = [];
  let count = 0;
  while (true) {
    const chunk = await reader.read();
    if (chunk.done) break;
    count += chunk.value.byteLength;
    if (count > 32_768) {
      await reader.cancel();
      throw new RangeError("Request too large");
    }
    chunks.push(chunk.value);
  }
  return input.parse(JSON.parse(Buffer.concat(chunks).toString("utf8")));
}

export async function POST(request: Request) {
  if (!isPageForgeEnabled()) return failure("PageForge is unavailable.", 404);
  if (!sameOrigin(request)) return failure("Invalid origin.", 403);
  let operation: z.output<typeof input>;
  try {
    operation = await readInput(request);
  } catch (error) {
    return error instanceof RangeError
      ? failure("Request is too large.", 413)
      : failure("Invalid proposal request.", 400);
  }
  const signal = AbortSignal.any([request.signal, AbortSignal.timeout(45_000)]);
  try {
    signal.throwIfAborted();
    const { prompt, requestId, target } = operation;
    const result = await generatePageForgeProposal({ prompt, requestId, signal, target });
    return Response.json(result, { headers });
  } catch (error) {
    if (signal.aborted) return failure("The assistant request was canceled or timed out.", 408);
    const result = pageForgeAssistantFailure(error);
    return failure(result.error, result.status);
  }
}
