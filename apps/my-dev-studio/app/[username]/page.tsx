import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AgentCompanion } from "@shared/assistant/agent-companion";
import { portfolioGuide } from "@shared/assistant/companion-guides";
import { createPortfolioMetadata } from "@shared/assistant/portfolio-metadata";
import { builderSnapshotIsPublic } from "@shared/config";

import { premiumChatAvailable } from "@/services/chat/get-access";
import { EngineerPortfolio } from "@/services/portfolio/engineer-portfolio";
import { getUsernameProfile } from "@/services/portfolio/get-profile";
import { loadPageResources } from "@/services/portfolio/get-resources";
import { platformSeo } from "@/services/site/get-site";
import PublicSitePage, {
  generatePublicSiteMetadata,
  hasPublicSite,
} from "@/views/pageforge/public-site";
import { PortfolioLayout } from "@/views/published/PortfolioLayout";
import { OwnerEditLink } from "@/views/user/OwnerEditLink";

export const maxDuration = 60;

type Props = { params: Promise<{ username: string }> };

// /{handle} shows the published PageForge homepage when one exists; otherwise the portfolio.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params;
  if (await hasPublicSite(username))
    return generatePublicSiteMetadata({
      params: Promise.resolve({ handle: username }),
      searchParams: Promise.resolve({}),
    });
  const { profile } = await getUsernameProfile((await params).username);
  if (!builderSnapshotIsPublic(profile)) notFound();
  return createPortfolioMetadata(profile, (await params).username, platformSeo);
}
export default async function Page(props: Props) {
  const { username } = await props.params;
  if (await hasPublicSite(username))
    return (
      <PublicSitePage
        params={Promise.resolve({ handle: username })}
        searchParams={Promise.resolve({})}
      />
    );
  return <PortfolioPage params={Promise.resolve({ username })} />;
}

async function PortfolioPage({ params }: Props) {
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
        <PortfolioLayout profile={saved} username={username} />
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
      />
    </>
  );
}
