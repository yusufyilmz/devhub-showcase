"use client";

import { useChatState } from "./useChatState";

export function useAddMessage() {
  return useChatState((state) => state.addMessage);
}
