import type { ChatMessage, ChatType } from "@internal/types";

export type ChatIdentity = { id: string; revision: number; name: string };
export type ChatState = {
  chatMessages: ChatMessage[];
  referralMessages: ChatMessage[];
  sessionId: string;
};
export type ChatStoreState = ChatState & {
  addMessage: (message: ChatMessage) => void;
  resetChat: (type: ChatType) => void;
};
