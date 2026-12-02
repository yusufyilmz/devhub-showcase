import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { urls } from "@shared/config";
import { PageForgePageComposition } from "@shared/ui/pageforge";

import { publicAssetPath, publicSitePath } from "@/services/pageforge/builder-paths";
import { getPublicRelease } from "@/services/pageforge/public-release";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ handle: string; path?: string[] }> };

async function load(params: Props["params"]) {
  const { handle, path = [] } = await params;
  if (path.length > 1) notFound();
  const requested = path[0] ?? "";
  const release = await getPublicRelease(handle, requested);
  if (!release) notFound();
  const canonical = publicSitePath(release.handle, release.path);
  // Temporary redirects preserve the active release when an owner restores an earlier version.
  if (handle !== release.handle || requested !== release.path) redirect(canonical);
  return { canonical, release };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { canonical, release } = await load(params);
  const { document } = release.content;
  const title = document.seo?.title ?? document.title;
  const description = document.seo?.description ?? null;
  const canonicalUrl = new URL(canonical, urls.studio.siteUrl()).href;
  return {
    alternates: { canonical: canonicalUrl },
    description,
    keywords: null,
    openGraph: {
      description: description ?? undefined,
      siteName: release.settings.title,
      title,
      url: canonicalUrl,
    },
    title,
    twitter: { card: "summary", description: description ?? undefined, title },
  };
}

export default async function PublishedPage({ params }: Props) {
  const { release } = await load(params);
  const routes = new Map(release.routes.map((route) => [route.id, route.path]));
  return (
    <PageForgePageComposition
      assetUrl={(id) => publicAssetPath(release.handle, id)}
      content={release.content}
      hrefForPage={(id) => {
        const path = routes.get(id);
        return path === undefined ? undefined : publicSitePath(release.handle, path);
      }}
      navigationLabels={Object.fromEntries(release.routes.map((route) => [route.id, route.title]))}
      pageId={release.id}
      settings={release.settings}
    />
  );
}
