import type { Metadata } from "next";

import PortfolioPage, {
  generatePortfolioMetadata,
} from "@/features/pageforge/portfolios/public/published/PortfolioPage";
import PublicSitePage, {
  generatePublicSiteMetadata,
  hasPublicSite,
  type PublicSiteProps,
} from "@/features/pageforge/public-site/PublicSitePage";

import { handleSendMessageAction } from "../../../actions";

// /{handle} is the published homepage (a PageForge site, or else the portfolio).
// /{handle}/{path} is a published PageForge page or collection.
export const dynamic = "force-dynamic";
export const maxDuration = 60;

type Props = {
  params: Promise<{ username: string; path?: string[] }>;
  searchParams: PublicSiteProps["searchParams"];
};

function siteProps({ params, searchParams }: Props): PublicSiteProps {
  return {
    params: params.then(({ username, path }) => ({ handle: username, path })),
    searchParams,
  };
}

async function isPortfolioHome({ params }: Props) {
  const { username, path = [] } = await params;
  return path.length === 0 && !(await hasPublicSite(username));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  if (await isPortfolioHome(props))
    return generatePortfolioMetadata({
      params: props.params.then(({ username }) => ({ username })),
    });
  return generatePublicSiteMetadata(siteProps(props));
}

export default async function Page(props: Props) {
  if (await isPortfolioHome(props))
    return (
      <PortfolioPage
        params={props.params.then(({ username }) => ({ username }))}
        sendMessage={handleSendMessageAction}
      />
    );
  return <PublicSitePage {...siteProps(props)} />;
}
