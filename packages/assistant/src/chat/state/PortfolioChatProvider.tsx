"use client";

import { type ReactNode, useEffect, useState } from "react";

import { ChatContext } from "./chat-context";
import { chatStorage } from "./chat-storage";
import { createChatStore } from "./chat-store";
import type { ChatIdentity } from "./types";

type PortfolioChatProps = { identity: ChatIdentity; children: ReactNode };

/** One chat store for one identity, restored from storage after mount. */
function PortfolioChatScope({ identity, children }: PortfolioChatProps) {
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
