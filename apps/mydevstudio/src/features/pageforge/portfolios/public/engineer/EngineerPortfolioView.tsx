"use client";

import type { ComponentProps, ReactNode } from "react";

import { ChatSection } from "@internal/assistant/chat/ui";
import { getPortfolioResources } from "@internal/pageforge/portfolio";
import { type ArrangePortfolioSections, EngineerPage } from "@internal/pageforge/portfolio/ui";
import type { ChatMessage } from "@internal/types";
import { type PortfolioProfile, publicChatSources, selectPortfolioContent } from "@internal/types";
import { PortfolioSources } from "@mydevstudio/ui/portfolio/controls";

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
  handleSendMessage: (
    input: ChatMessage,
    sessionId: string,
    onDelta?: (text: string) => void,
  ) => Promise<ChatMessage>;
  ownerLink?: ReactNode;
  profile: PortfolioProfile;
  referrals?: ComponentProps<typeof EngineerPage>["referrals"];
}

export function EngineerPortfolioView({
  arrange,
  profile,
  ownerLink,
  referrals = [],
  extras = false,
  featured = extras,
  chatIdentity,
  handleSendMessage,
}: EngineerPortfolioProps) {
  const canonicalProfile = profile;
  profile = selectPortfolioContent(profile);
  const chat =
    extras && chatIdentity ? (
      <ChatSection
        handleSendMessage={handleSendMessage}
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
