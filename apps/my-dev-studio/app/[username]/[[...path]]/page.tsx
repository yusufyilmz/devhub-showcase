import type { Metadata } from "next";

import PublicSitePage, {
  generatePublicSiteMetadata,
  type PublicSiteProps,
} from "@/views/pageforge/public-site";

// Published PageForge pages and collections live under the handle: /{handle}/{page}.
export const dynamic = "force-dynamic";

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

export function generateMetadata(props: Props): Promise<Metadata> {
  return generatePublicSiteMetadata(siteProps(props));
}

export default function Page(props: Props) {
  return <PublicSitePage {...siteProps(props)} />;
}
