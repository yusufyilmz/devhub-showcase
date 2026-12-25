"use client";

import type { ComponentProps, ReactNode } from "react";

import { ChatSection } from "@internal/assistant/chat/ui";
import { getPortfolioResources } from "@internal/pageforge/portfolio";
import { type ArrangePortfolioSections, EngineerPage } from "@internal/pageforge/portfolio/ui";
import type { ChatMessage } from "@internal/types";
import { type PortfolioProfile, publicChatSources, selectPortfolioContent } from "@internal/types";
import { PortfolioSources } from "@mystudio/ui/portfolio-controls";

interface EngineerPortfolioProps {
  arrange?: ArrangePortfolioSections;
  chatIdentity?: {
    id: string;
    username: string;
    name: string;
    revision: number;
  };
  extras?: boolean;
  featured?: boolean;
  ownerLink?: ReactNode;
  profile: PortfolioProfile;
  referrals?: ComponentProps<typeof EngineerPage>["referrals"];
  sendMessage?: (username: string, message: ChatMessage, sessionId: string) => Promise<ChatMessage>;
}

export function EngineerPortfolio({
  arrange,
  profile,
  ownerLink,
  referrals = [],
  extras = false,
  featured = extras,
  chatIdentity,
  sendMessage,
}: EngineerPortfolioProps) {
  const canonicalProfile = profile;
  profile = selectPortfolioContent(profile);
  const chat =
    extras && chatIdentity && sendMessage ? (
      <ChatSection
        handleSendMessage={async (message, sessionId, onDelta) => {
          const { username } = chatIdentity;
          if (!username) throw new Error("Chat is unavailable");
          if (message.type === "cv" && onDelta) {
            const { streamPortfolioAnswer } = await import("@internal/assistant/stream-client");
            const content = await streamPortfolioAnswer(
              username,
              sessionId,
              message.content,
              onDelta,
            );
            return {
              ...message,
              category: "unknown",
              content,
              role: "assistant" as ChatMessage["role"],
              timestamp: Date.now(),
            };
          }
          return sendMessage(username, message, sessionId);
        }}
        identity={chatIdentity}
        leading={ownerLink}
        portfolioChatHref={`/${encodeURIComponent(chatIdentity.username)}/chat`}
        sources={
          <PortfolioSources
            sources={publicChatSources({
              id: chatIdentity.id,
              isPublic: true,
              profile: canonicalProfile,
              revision: chatIdentity.revision,
              updatedAt: "",
              username: chatIdentity.username,
            })}
          />
        }
      />
    ) : null;
  return (
    <EngineerPage
      arrange={arrange}
      chat={chat}
      extras={extras}
      featured={featured}
      ownerLink={chat ? undefined : ownerLink}
      profile={profile}
      referrals={referrals}
      resources={getPortfolioResources(profile)}
      sourceProfile={canonicalProfile}
    />
  );
}
