import { getMessages } from "@internal/config/i18n";
import { type ChatMessage, ChatRole, type ReferralMessage } from "@internal/types";

// Fixed replies are English until the visitor chat's locale is chosen (see the i18n plan).
const text = getMessages("en").chat.chatMessages;

export const cvWelcomeMessage: ChatMessage = {
  category: "greeting",
  content: text.cvWelcomeMessage,
  role: ChatRole.System,
  timestamp: Date.now(),
  title: text.titles.cvWelcome,
  type: "cv",
};

export const referralWelcomeMessage: ReferralMessage = {
  category: "greeting",
  content: text.referralWelcomeMessage,
  role: ChatRole.System,
  timestamp: Date.now(),
  title: text.titles.referralWelcome,
  type: "referral",
};

export const referralFinishMessage: ReferralMessage = {
  category: "end",
  content: text.referralFinishMessage,
  role: ChatRole.System,
  timestamp: Date.now(),
  type: "referral",
};

export const failureMessage: ChatMessage = {
  category: "error",
  content: text.failureMessage,
  role: ChatRole.System,
  timestamp: Date.now(),
  title: text.titles.error,
  type: "cv",
};

export const processErrorMessage: ChatMessage = {
  category: "error",
  content: text.processErrorMessage,
  role: ChatRole.System,
  timestamp: Date.now(),
  title: text.titles.error,
  type: "cv",
};

export const goodbyeMessage: ChatMessage = {
  category: "end",
  content: text.goodbyeMessage,
  role: ChatRole.System,
  timestamp: Date.now(),
  title: text.titles.goodbye,
  type: "cv",
};

export const outOfTopicMessage: ChatMessage = {
  category: "outOfTopic",
  content: text.outOfTopicMessage,
  role: ChatRole.System,
  timestamp: Date.now(),
  type: "cv",
};

export const greetingMessage: ChatMessage = {
  category: "greeting",
  content: text.greetingMessage,
  role: ChatRole.System,
  timestamp: Date.now(),
  type: "cv",
};

export const unknownMessage: ChatMessage = {
  category: "unknown",
  content: text.unknownMessage,
  role: ChatRole.System,
  timestamp: Date.now(),
  type: "cv",
};

export const notMeaningfulMessage: ChatMessage = {
  category: "notMeaningful",
  content: text.notMeaningfulMessage,
  role: ChatRole.System,
  timestamp: Date.now(),
  type: "cv",
};

export const simpleResponseMessage: ChatMessage = {
  category: "simpleResponse",
  content: text.simpleResponseMessage,
  role: ChatRole.System,
  timestamp: Date.now(),
  type: "cv",
};
