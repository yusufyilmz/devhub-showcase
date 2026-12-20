import { env } from "@internal/config/env";

import { AssistantService } from "../generation/provider";

/** No draft, account data, tools or conversation history are sent to the model. */
export async function answerStudioQuestion(message: string) {
  const reply = await new AssistantService().generate(
    "EDITOR",
    {
      input: [{ content: message, role: "user" }],
      instructions:
        "Give public MyDevStudio guidance in the language of the question. Answer in at most 150 words. Studio manages sites, pages and sections, portfolios and CVs. Start a private draft, preview and explicitly publish when ready. Personal appearance is in the header. You cannot see private data or make changes. For workspace changes explain manual steps or suggest Studio Pro. Never claim to have changed anything.",
      max_output_tokens: 400,
      model: env.OPENAI_EDITOR_MODEL || "gpt-6-luna",
      store: false,
    },
    AbortSignal.timeout(45000),
  );
  if (!reply.output_text.trim() || reply.status !== "completed")
    throw new Error("Incomplete reply");
  return reply.output_text;
}
