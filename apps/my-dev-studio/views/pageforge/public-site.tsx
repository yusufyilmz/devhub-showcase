import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { PageForgeCollectionList, PageForgePageComposition } from "@shared/ui/pageforge";

import { publicAssetPath, publicSitePath } from "@/services/pageforge/builder-paths";
import { getPageForgeCustomOrigin, pageForgePublicUrl } from "@/services/pageforge/domain-routing";
import { type CollectionQuery, getPublicCollection } from "@/services/pageforge/public-collection";
import { getPublicRelease } from "@/services/pageforge/public-release";
import { PublicCollectionView } from "@/views/pageforge/public-collection";
import { ReportPageForgeSite } from "@/views/pageforge/report-site";

type Props = {
  params: Promise<{ handle: string; path?: string[] }>;
  searchParams: Promise<CollectionQuery>;
};

async function load({ params, searchParams }: Props) {
  const { handle, path = [] } = await params;
  if (path.length > 2) notFound();
  const requested = path[0] ?? "";
  if (path.length < 2) {
    const release = await getPublicRelease(handle, requested);
    if (release) {
      const origin = await getPageForgeCustomOrigin(release.handle);
      const canonical = pageForgePublicUrl(release.handle, release.path, origin);
      // Temporary redirects preserve the active release when an owner restores an earlier version.
      if (handle !== release.handle || requested !== release.path) redirect(canonical);
      return { canonical, kind: "page" as const, origin, release };
    }
  }
  const { tag, page } = await searchParams;
  const collection = await getPublicCollection(handle, requested, path[1], tag, page);
  if (!collection) notFound();
  const collectionPath = collection.entry
    ? `${collection.slug}/${collection.entry.slug}`
    : collection.slug;
  const origin = await getPageForgeCustomOrigin(collection.handle);
  const canonical = pageForgePublicUrl(collection.handle, collectionPath, origin);
  if (handle !== collection.handle || path.join("/") !== collectionPath) redirect(canonical);
  return { canonical, collection, kind: "collection" as const, origin };
}

export type PublicSiteProps = Props;

export async function hasPublicSite(handle: string) {
  return Boolean(await getPublicRelease(handle, ""));
}

export async function generatePublicSiteMetadata(props: Props): Promise<Metadata> {
  const route = await load(props);
  const { canonical: canonicalUrl } = route;
  if (route.kind === "collection") {
    const { collection } = route;
    return {
      alternates: { canonical: canonicalUrl },
      description: collection.entry?.summary,
      title: collection.entry?.title ?? collection.title,
    };
  }
  const { release } = route;
  const { document } = release.content;
  const title = document.seo?.title ?? document.title;
  const description = document.seo?.description ?? null;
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

export default async function PublicSitePage(props: Props) {
  const route = await load(props);
  if (route.kind === "collection") {
    const { collection } = route;
    return (
      <>
        <PublicCollectionView
          collection={collection}
          entry={collection.entry}
          handle={collection.handle}
          origin={route.origin}
          settings={collection.settings}
          tag={collection.tag}
        />
        <ReportPageForgeSite handle={collection.handle} />
      </>
    );
  }
  const { canonical, origin, release } = route;
  const printable = release.content.sections.some(
    ({ document }) => document.kind === "text" && document.menu,
  );
  const routes = new Map(release.routes.map((route) => [route.id, route.path]));
  return (
    <>
      <PageForgePageComposition
        assetUrl={(id) => publicAssetPath(release.handle, id)}
        content={release.content}
        hrefForPage={(id) => {
          const path = routes.get(id);
          return path === undefined
            ? undefined
            : origin
              ? pageForgePublicUrl(release.handle, path, origin)
              : publicSitePath(release.handle, path);
        }}
        navigationLabels={Object.fromEntries(
          release.routes.map((route) => [route.id, route.title]),
        )}
        pageId={release.id}
        settings={release.settings}
      >
        {release.collections.map((collection) => (
          <PageForgeCollectionList
            collection={collection}
            embedded
            href={(path) => pageForgePublicUrl(release.handle, path, origin)}
            key={collection.slug}
            language={release.settings.language}
          />
        ))}
      </PageForgePageComposition>
      {printable && <p className="hidden print:block">{canonical}</p>}
      <ReportPageForgeSite handle={release.handle} />
    </>
  );
}
