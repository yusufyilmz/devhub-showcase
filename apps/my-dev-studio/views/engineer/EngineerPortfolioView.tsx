"use client";

import type { ComponentProps, ReactNode } from "react";

import { getPortfolioResources } from "@shared/lib/services/portfolio";
import type { ChatMessage } from "@shared/types";
import { type PortfolioProfile, publicChatSources, selectPortfolioContent } from "@shared/types";
import { ChatSection } from "@shared/ui_old/chat";
import type { ReferralSection } from "@shared/ui_old/sections";

import { type ArrangePortfolioSections, EngineerPage } from "./EngineerPage";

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
  referrals?: ComponentProps<typeof ReferralSection>["referrals"];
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
        sources={publicChatSources({
          id: chatIdentity.id,
          isPublic: true,
          profile: canonicalProfile,
          revision: chatIdentity.revision,
          updatedAt: "",
          username: chatIdentity.username,
        })}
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
