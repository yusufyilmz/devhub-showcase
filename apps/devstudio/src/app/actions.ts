"use server";

import {
  createCVModel,
  failureMessage,
  MessageProcessor,
  PortfolioChatModel,
} from "@internal/assistant";
import { portfolioChatInput } from "@internal/assistant/chat";
import { isCategoryReferralCategory } from "@internal/lib/services/referral-category";
import { type ChatMessage, ChatRole, type ReviewState } from "@internal/types";
import { logger } from "@internal/utils/logger";

import { answerPremiumChat } from "@/features/assistant/visitor-chat/get-access";
import {
  assertCurrentPublication,
  requireMainPortfolioChat,
} from "@/features/assistant/visitor-chat/get-stream-access";
import {
  decidePortfolioReview,
  savePortfolioReferral,
} from "@/features/reviews/services/get-service";

export async function handlePremiumChatAction(
  username: string,
  message: string,
  sessionId: string,
  requestId: string,
): Promise<string> {
  const result = await answerPremiumChat(
    { message, requestId, sessionId, username },
    AbortSignal.timeout(45000),
  );
  return result.answer;
}

export async function handleSendMessageAction(
  username: string,
  message: ChatMessage,
  sessionId: string,
): Promise<ChatMessage> {
  if (!message?.content) return failureMessage;

  try {
    const input = portfolioChatInput.parse(message);
    const { knowledge, snapshot } = await requireMainPortfolioChat(username, sessionId);
    if (input.type === "cv") {
      const content = await new PortfolioChatModel().answer(
        knowledge,
        input.content,
        AbortSignal.timeout(45000),
      );
      await assertCurrentPublication(username, snapshot.id, snapshot.revision);
      return {
        category: "unknown",
        content,
        role: ChatRole.Assistant,
        timestamp: Date.now(),
        type: "cv",
      };
    }
    const normalizedMessage: ChatMessage = {
      ...message,
      content: input.content,
      role: ChatRole.User,
    };
    const messageProcessor = new MessageProcessor(logger, createCVModel(snapshot.profile));
    if (input.type === "referral" && isCategoryReferralCategory(normalizedMessage.category)) {
      await savePortfolioReferral(normalizedMessage.category, normalizedMessage.content, sessionId);
    }

    const botReply = await messageProcessor.processUserMessage(normalizedMessage);

    return botReply;
  } catch {
    logger.error("Portfolio chat request failed");
    return {
      category: "error",
      content: failureMessage.content,
      role: ChatRole.System,
      timestamp: Date.now(),
      type: message.type === "referral" ? "referral" : "cv",
    };
  }
}

export async function handleSubmitReviewAction(
  referralId: string,
  reviewState: ReviewState,
  updatedAt: string,
): Promise<boolean> {
  const result = await decidePortfolioReview(referralId, reviewState, updatedAt);
  return result !== "error";
}
