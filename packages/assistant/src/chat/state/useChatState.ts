"use client";

import { useContext } from "react";

import { useStore } from "zustand";

import { ChatContext } from "./chat-context";
import type { ChatStoreState } from "./types";

export function useChatState<T>(selector: (state: ChatStoreState) => T): T {
  const store = useContext(ChatContext);
  if (!store) throw new Error("A portfolio chat provider is required.");
  return useStore(store, selector);
}
