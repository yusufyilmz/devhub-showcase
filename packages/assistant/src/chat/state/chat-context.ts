"use client";

import { createContext } from "react";

import type { createChatStore } from "./chat-store";

export const ChatContext = createContext<ReturnType<typeof createChatStore> | null>(null);
