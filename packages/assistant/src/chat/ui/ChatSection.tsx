"use client";

import type React from "react";
import { useState } from "react";

import { MessageCircle, UserRoundPlus } from "lucide-react";

import { type ChatIdentity, PortfolioChatProvider, useChatState } from "@internal/runtime/chat";
import type { ChatMessage, ChatType } from "@internal/types";
import { Button } from "@mydevstudio/ui/button";

import { portfolioGuide } from "../../companion/guides";
import { GuidedCompanion } from "../../companion/ui/GuidedCompanion";
import { ChatPopupContainer } from "./ChatPopupContainer";

type ChatSectionProps = {
  portfolioChatHref?: string;
  sources?: React.ReactNode;
  handleSendMessage: (
    input: ChatMessage,
    sessionId: string,
    onDelta?: (text: string) => void,
  ) => Promise<ChatMessage>;
};

export const ChatSection = ({
  identity,
  leading,
  ...props
}: ChatSectionProps & { identity: ChatIdentity; leading?: React.ReactNode }) => (
  <PortfolioChatProvider identity={identity} key={`${identity.id}:${identity.revision}`}>
    <ChatControls {...props} leading={leading} />
  </PortfolioChatProvider>
);
const ChatControls: React.FC<ChatSectionProps & { leading?: React.ReactNode }> = ({
  handleSendMessage,
  portfolioChatHref,
  sources,
  leading,
}) => {
  const [type, setType] = useState<ChatType>("cv");
  const [isOpen, setIsOpen] = useState(false);
  const resetChat = useChatState((state) => state.resetChat);

  const closeChat = (chatFinished: boolean) => {
    setIsOpen(!isOpen);

    if (chatFinished) {
      resetChat(type);
    }
  };

  return (
    <>
      {portfolioChatHref && !isOpen && (
        <GuidedCompanion
          agent="portfolio"
          className="portfolio-agent-companion"
          guide={portfolioGuide}
          href={portfolioChatHref}
          label="Portfolio assistant"
        />
      )}
      <div className="fixed bottom-6 right-4 flex flex-col items-end gap-3 z-[200] sm:right-8">
        {leading}
        {!portfolioChatHref && (
          <Button
            aria-label={"Resume Chat"}
            className="rounded-full"
            onClick={() => {
              setType("cv");
              setIsOpen(!isOpen);
            }}
            presentation="icon"
            size="lg"
            variant="outline"
          >
            <MessageCircle aria-hidden="true" />
          </Button>
        )}
        <Button
          aria-label={"Referral Chat"}
          className="rounded-full"
          onClick={() => {
            setType("referral");
            setIsOpen(!isOpen);
          }}
          presentation="icon"
          size="lg"
          variant="outline"
        >
          <UserRoundPlus aria-hidden="true" />
        </Button>
      </div>
      {isOpen && (
        <ChatPopupContainer
          closeChat={closeChat}
          handleSendMessage={handleSendMessage}
          sources={sources}
          type={type}
        />
      )}
    </>
  );
};
