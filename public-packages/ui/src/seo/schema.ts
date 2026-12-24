/** JSON-LD graphs. Nodes refer to each other by `@id`; serializing drops unset values. */
type SchemaNode = { "@type": string } & Record<string, unknown>;

const graph = (...nodes: SchemaNode[]) => ({
  "@context": "https://schema.org" as const,
  "@graph": nodes,
});

const websiteId = (siteUrl: string) => `${new URL(siteUrl).href}#website`;

export type SiteSchemaInput = {
  description?: string;
  locale?: string;
  name: string;
  /** Adds an organization with the site's name as the website's publisher. */
  publisher?: { logo?: string };
  url: string;
};

export function createSiteSchema({ description, locale, name, publisher, url }: SiteSchemaInput) {
  const home = new URL(url).href;
  const organizationId = `${home}#organization`;
  return graph(
    {
      "@id": websiteId(url),
      "@type": "WebSite",
      description,
      inLanguage: locale,
      name,
      publisher: publisher ? { "@id": organizationId } : undefined,
      url: home,
    },
    ...(publisher
      ? [
          {
            "@id": organizationId,
            "@type": "Organization",
            logo: publisher.logo,
            name,
            url: home,
          },
        ]
      : []),
  );
}

export type ArticleSchemaInput = {
  as?: "BlogPosting" | "CollectionPage" | "CreativeWork" | "WebPage";
  author?: string;
  /** The whole trail, from the site's home to this page. */
  breadcrumbs?: { name: string; url: string }[];
  dateModified?: string;
  datePublished?: string;
  description?: string;
  image?: string;
  /** The site this page belongs to, as given to `createSiteSchema`. */
  siteUrl: string;
  title: string;
  url: string;
};

export function createArticleSchema({
  as = "BlogPosting",
  author,
  breadcrumbs = [],
  dateModified,
  datePublished,
  description,
  image,
  siteUrl,
  title,
  url,
}: ArticleSchemaInput) {
  const breadcrumbId = `${url}#breadcrumb`;
  return graph(
    {
      "@id": `${url}#page`,
      "@type": as,
      author: author ? { "@type": "Person", name: author } : undefined,
      breadcrumb: breadcrumbs.length ? { "@id": breadcrumbId } : undefined,
      dateModified: dateModified ?? datePublished,
      datePublished,
      description: description || undefined,
      headline: title,
      image,
      isPartOf: { "@id": websiteId(siteUrl) },
      name: title,
      url,
    },
    ...(breadcrumbs.length
      ? [
          {
            "@id": breadcrumbId,
            "@type": "BreadcrumbList",
            itemListElement: breadcrumbs.map(({ name, url: item }, index) => ({
              "@type": "ListItem",
              item,
              name,
              position: index + 1,
            })),
          },
        ]
      : []),
  );
}
