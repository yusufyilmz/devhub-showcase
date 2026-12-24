"use client";

import type { ChatType } from "@internal/types";

import { useChatState } from "./useChatState";

export function useChatMessages(type: ChatType) {
  return useChatState((state) =>
    type === "referral" ? state.referralMessages : state.chatMessages,
  );
}
