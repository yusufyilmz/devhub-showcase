"use client";

import { type ReactNode, useEffect, useState } from "react";

import { chatStorage } from "../storage/chatStorage";
import { ChatContext, type ChatIdentity, createChatStore } from "./chat-store";

type PortfolioChatProps = { identity: ChatIdentity; children: ReactNode };

/** One chat store for one identity, restored from storage after mount. */
export function PortfolioChatScope({ identity, children }: PortfolioChatProps) {
  const [store] = useState(() => createChatStore(identity));
  useEffect(() => {
    store.persist.rehydrate();
  }, [store]);
  return <ChatContext.Provider value={store}>{children}</ChatContext.Provider>;
}

/** Starts a fresh chat scope whenever the visitor or portfolio identity changes. */
export function PortfolioChatProvider(props: PortfolioChatProps) {
  return <PortfolioChatScope {...props} key={chatStorage.portfolioKey(props.identity)} />;
}
