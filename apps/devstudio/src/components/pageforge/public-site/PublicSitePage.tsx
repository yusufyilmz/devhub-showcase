import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { isLocale, localeNames } from "@internal/config/i18n";
import { getPageForgeDrafts } from "@internal/lib/services/pageforge-drafts";
import { PageDocument, PageForgeCollectionList } from "@internal/pageforge/renderer";
import { ReportPageForgeSite } from "@internal/pageforge/site-builder";
import { Button } from "@mystudio/ui/button";
import { ArticleSchema, SiteSchema } from "@mystudio/ui/seo";

import {
  type CollectionQuery,
  collectionPageUrl,
  getPublicCollection,
} from "@/lib/pageforge/public-site/public-collection";
import { getPublicRelease } from "@/lib/pageforge/public-site/public-release";
import {
  getPageForgeCustomOrigin,
  pageForgePublicUrl,
} from "@/lib/pageforge/publishing/domain-routing";
import { publicAssetPath, publicSitePath } from "@/lib/pageforge/routes";

import { PublicCollectionView } from "./PublicCollectionView";

type Props = {
  params: Promise<{ handle: string; path?: string[] }>;
  searchParams: Promise<CollectionQuery>;
};

async function load({ params, searchParams }: Props) {
  const { handle, path = [] } = await params;
  if (path.length > 2) notFound();
  const requested = path.join("/");
  if (path.length < 2 || isLocale(path[0])) {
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
  const collection = await getPublicCollection(handle, path[0] ?? "", path[1], tag, page);
  if (!collection) notFound();
  const collectionPath = collection.entry
    ? `${collection.slug}/${collection.entry.slug}`
    : collection.slug;
  const origin = await getPageForgeCustomOrigin(collection.handle);
  const canonical = pageForgePublicUrl(collection.handle, collectionPath, origin);
  if (handle !== collection.handle || requested !== collectionPath) {
    redirect(
      collection.entry ? canonical : collectionPageUrl(canonical, collection.tag, collection.page),
    );
  }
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
  const { release, origin } = route;
  const { document } = release.content;
  const title = document.seo?.title ?? document.title;
  const description = document.seo?.description ?? null;
  return {
    alternates: {
      canonical: canonicalUrl,
      languages: Object.fromEntries(
        Object.entries(release.alternates).map(([locale, path]) => [
          locale,
          pageForgePublicUrl(release.handle, path, origin),
        ]),
      ),
    },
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
    const { canonical, collection, origin } = route;
    const { entry, handle, settings } = collection;
    const home = pageForgePublicUrl(handle, "", origin);
    const list = pageForgePublicUrl(handle, collection.slug, origin);
    return (
      <>
        <SiteSchema locale={settings.language} name={settings.title} url={home} />
        <ArticleSchema
          as={
            entry ? (collection.kind === "post" ? "BlogPosting" : "CreativeWork") : "CollectionPage"
          }
          author={entry?.byline}
          breadcrumbs={[
            { name: settings.title, url: home },
            { name: collection.title, url: list },
            ...(entry ? [{ name: entry.title, url: canonical }] : []),
          ]}
          description={entry?.summary}
          siteUrl={home}
          title={entry?.title ?? collection.title}
          url={canonical}
        />
        <PublicCollectionView
          collection={collection}
          entry={collection.entry}
          handle={collection.handle}
          origin={route.origin}
          settings={collection.settings}
          tag={collection.tag}
        />
        <ReportPageForgeSite action={`/api/pageforge/report/${collection.handle}`} />
      </>
    );
  }
  const { canonical, origin, release } = route;
  const home = pageForgePublicUrl(release.handle, "", origin);
  const { seo, title: pageTitle } = release.content.document;
  const title = seo?.title ?? pageTitle;
  const ownerSite = await getPageForgeDrafts()
    .then((drafts) => drafts.listSites())
    .then((sites) => sites.find((site) => site.handle === release.handle))
    .catch(() => undefined);
  const printable = release.content.sections.some(
    ({ document }) => document.kind === "text" && document.menu,
  );
  const routes = new Map(release.routes.map((route) => [route.id, route.path]));
  const translatedNav = new Map(
    release.routes
      .filter((route) => route.locale === release.locale && route.sourceId)
      .map((route) => [route.sourceId, route]),
  );
  const switchLinks = Object.entries(release.alternates).filter(
    ([locale, path]) => isLocale(locale) && path !== release.path,
  );
  return (
    <>
      <SiteSchema
        locale={release.locale ?? release.settings.language}
        name={release.settings.title}
        url={home}
      />
      <ArticleSchema
        as="WebPage"
        breadcrumbs={
          release.path
            ? [
                { name: release.settings.title, url: home },
                { name: title, url: canonical },
              ]
            : []
        }
        description={seo?.description}
        siteUrl={home}
        title={title}
        url={canonical}
      />
      <PageDocument
        allowEmailDraft
        assets={release.assets}
        assetUrl={(id) => publicAssetPath(release.handle, id)}
        collections={release.collections}
        content={release.content}
        hrefForPage={(id) => {
          const path = translatedNav.get(id)?.path ?? routes.get(id);
          return path === undefined
            ? undefined
            : origin
              ? pageForgePublicUrl(release.handle, path, origin)
              : publicSitePath(release.handle, path);
        }}
        navigationLabels={Object.fromEntries(
          release.routes.map((route) => [
            route.id,
            translatedNav.get(route.id)?.title ?? route.title,
          ]),
        )}
        pageId={release.id}
        settings={{ ...release.settings, language: release.locale ?? release.settings.language }}
      >
        {ownerSite && (
          <Button
            className="w-fit"
            href={pageForgePublicUrl(release.handle, "studio")}
            variant="outline"
          >
            Edit in Studio
          </Button>
        )}
        {switchLinks.length > 0 && (
          <nav aria-label={release.locale === "tr" ? "Sayfa dili" : "Page language"}>
            {switchLinks.map(
              ([locale, path]) =>
                isLocale(locale) && (
                  <Button
                    href={pageForgePublicUrl(release.handle, path, origin)}
                    key={locale}
                    lang={locale}
                    variant="link"
                  >
                    {localeNames[locale]}
                  </Button>
                ),
            )}
          </nav>
        )}
        {release.collections.map((collection) => (
          <PageForgeCollectionList
            collection={collection}
            embedded
            href={(path) => pageForgePublicUrl(release.handle, path, origin)}
            key={collection.slug}
            language={release.locale ?? release.settings.language}
            layout={
              release.content.document.schemaVersion === 1
                ? release.content.document.layout
                : "flow"
            }
          />
        ))}
      </PageDocument>
      {printable && <p className="hidden print:block">{canonical}</p>}
      <ReportPageForgeSite action={`/api/pageforge/report/${release.handle}`} />
    </>
  );
}
