import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ComponentProps } from "react";

import { builderSnapshotIsPublic } from "@shared/types";
import { AgentCompanion } from "@shared/ui_old/chat";
import { portfolioGuide } from "@shared/ui_old/chat/guides";

import { premiumChatAvailable } from "@/features/assistant/visitor-chat/get-access";
import { OwnerEditLink } from "@/features/pageforge/portfolios/OwnerEditLink";
import { getUsernameProfile } from "@/features/pageforge/portfolios/public/get-profile";
import { loadPageResources } from "@/features/pageforge/portfolios/public/get-resources";
import { createPortfolioMetadata } from "@/features/pageforge/portfolios/public/portfolio-metadata";
import { PortfolioLayoutView } from "@/features/pageforge/portfolios/public/published/PortfolioLayoutView";
import { platformSeo } from "@/lib/site/get-site";

import { EngineerPortfolio } from "../engineer/EngineerPortfolio";

type Props = { params: Promise<{ username: string }> };
type PortfolioPageProps = Props & {
  sendMessage: ComponentProps<typeof EngineerPortfolio>["sendMessage"];
};

export async function generatePortfolioMetadata({ params }: Props): Promise<Metadata> {
  const { profile } = await getUsernameProfile((await params).username);
  if (!builderSnapshotIsPublic(profile)) notFound();
  return createPortfolioMetadata(profile, (await params).username, platformSeo);
}

export default async function PortfolioPage({ params, sendMessage }: PortfolioPageProps) {
  const { username } = await params;
  const { profile: saved, id, revision } = await getUsernameProfile(username);
  if (!builderSnapshotIsPublic(saved)) notFound();
  const original = id === "main";
  const engineer = !saved.portfolioType || saved.portfolioType === "engineer";
  const mainPortfolioChat = original && engineer && saved.publicationVisibility !== "password";
  const canChat =
    !mainPortfolioChat &&
    id &&
    saved.publicationVisibility !== "password" &&
    (await premiumChatAvailable(id));
  const widget = mainPortfolioChat ? null : (
    <AgentCompanion
      agent="portfolio"
      guide={portfolioGuide}
      href={canChat ? `/${encodeURIComponent(username)}/chat` : "#main-content"}
      label={canChat ? `Ask about ${saved.name}` : "Explore this portfolio"}
    />
  );
  if (!engineer)
    return (
      <>
        {widget}
        <OwnerEditLink offset={Boolean(widget)} username={username} />
        <PortfolioLayoutView profile={saved} username={username} />
      </>
    );
  const referrals = original ? (await loadPageResources()).referrals : [];
  const profile = {
    ...saved,
    cvUrl: !saved.cvUrl || saved.cvUrl === "/cv.pdf" ? `/${username}/cv.pdf` : saved.cvUrl,
  };
  return (
    <>
      {widget}
      <EngineerPortfolio
        chatIdentity={
          mainPortfolioChat && id ? { id, name: saved.name, revision, username } : undefined
        }
        extras={original}
        ownerLink={
          <OwnerEditLink floating={!original} offset={Boolean(widget)} username={username} />
        }
        profile={profile}
        referrals={referrals}
        sendMessage={sendMessage}
      />
    </>
  );
}
