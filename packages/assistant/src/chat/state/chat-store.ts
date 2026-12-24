import { persist } from "zustand/middleware";
import { createStore } from "zustand/vanilla";

import { type ChatMessage, ChatRole, type ChatType } from "@internal/types";

import { chatStorage } from "./chat-storage";
import type { ChatIdentity, ChatStoreState } from "./types";

export function createChatStore(identity: ChatIdentity) {
  const welcome = (type: ChatType): ChatMessage => ({
    category: "greeting",
    content:
      type === "cv"
        ? `Ask about ${identity.name}’s published experience, projects and skills.`
        : `Share your professional feedback for ${identity.name}.`,
    role: ChatRole.System,
    title: `${identity.name}’s ${type === "cv" ? "portfolio" : "referral"} assistant`,
    type,
  });
  return createStore<ChatStoreState>()(
    persist(
      (set) => ({
        addMessage: (message) =>
          set((state) =>
            message.type === "referral"
              ? { referralMessages: [...state.referralMessages, message].slice(-20) }
              : { chatMessages: [...state.chatMessages, message].slice(-20) },
          ),
        chatMessages: [welcome("cv")],
        referralMessages: [welcome("referral")],
        resetChat: (type) =>
          set(
            type === "referral"
              ? { referralMessages: [welcome(type)] }
              : { chatMessages: [welcome(type)] },
          ),
        sessionId: crypto.randomUUID(),
      }),
      chatStorage.persistence<ChatStoreState>(identity),
    ),
  );
}
