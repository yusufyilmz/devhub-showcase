import OpenAI from "openai";
import type { Logger } from "pino";

import { env } from "@internal/config/env";
import type { ChatMessage } from "@internal/types";

import { AssistantService } from "../../generation/provider";
import { summarizeQuestions } from "./summarizer";

export class ChatGPTService {
  openai: OpenAI;

  constructor(private readonly logger: Logger) {
    this.openai = new OpenAI({ apiKey: env.OPENAI_API_KEY ?? "" });
  }

  async generateResponse(
    message: string,
    systemMessage = "",
    sessionMessages: ChatMessage[] = [],
  ): Promise<string> {
    try {
      const model = env.OPENAI_MODEL || "gpt-4.1-mini";
      const history = summarizeQuestions(sessionMessages, model);
      const input = [history, message]
        .filter(Boolean)
        .map((content) => ({ content, role: "user" as const }));

      const response = await new AssistantService(this.openai).generate("CHAT", {
        input,
        instructions: systemMessage,
        max_output_tokens: 150,
        model,
        store: false,
      });

      const responseMessage = response.status === "completed" ? response.output_text : "";

      if (!responseMessage) {
        throw new Error("GPT response is empty");
      }

      return responseMessage;
    } catch (error) {
      this.logger.error("Portfolio model request failed");

      throw error;
    }
  }
}
