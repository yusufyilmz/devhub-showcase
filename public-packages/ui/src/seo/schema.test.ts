import { describe, expect, it } from "vitest";

import { createArticleSchema, createSiteSchema } from "./schema";

describe("createSiteSchema", () => {
  it("describes a website on its own", () => {
    expect(
      createSiteSchema({
        description: "Work and notes",
        locale: "tr",
        name: "Ada",
        url: "https://ada.example/",
      }),
    ).toEqual({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@id": "https://ada.example/#website",
          "@type": "WebSite",
          description: "Work and notes",
          inLanguage: "tr",
          name: "Ada",
          url: "https://ada.example/",
        },
      ],
    });
  });

  it("links the publishing organization by id", () => {
    const [website, organization] = createSiteSchema({
      name: "Studio",
      publisher: { logo: "https://studio.example/icon.svg" },
      url: "https://studio.example",
    })["@graph"];
    expect(website).toMatchObject({
      publisher: { "@id": "https://studio.example/#organization" },
    });
    expect(organization).toEqual({
      "@id": "https://studio.example/#organization",
      "@type": "Organization",
      logo: "https://studio.example/icon.svg",
      name: "Studio",
      url: "https://studio.example/",
    });
  });
});

describe("createArticleSchema", () => {
  const post = {
    siteUrl: "https://ada.example",
    title: "Summer",
    url: "https://ada.example/journal/summer",
  };

  it("joins the page to its website, author and breadcrumb trail", () => {
    const [page, trail] = createArticleSchema({
      ...post,
      author: "Ada",
      breadcrumbs: [
        { name: "Home", url: "https://ada.example/" },
        { name: "Summer", url: post.url },
      ],
    })["@graph"];
    expect(page).toEqual({
      "@id": `${post.url}#page`,
      "@type": "BlogPosting",
      author: { "@type": "Person", name: "Ada" },
      breadcrumb: { "@id": `${post.url}#breadcrumb` },
      headline: "Summer",
      isPartOf: { "@id": "https://ada.example/#website" },
      name: "Summer",
      url: post.url,
    });
    expect(trail).toEqual({
      "@id": `${post.url}#breadcrumb`,
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", item: "https://ada.example/", name: "Home", position: 1 },
        { "@type": "ListItem", item: post.url, name: "Summer", position: 2 },
      ],
    });
  });

  it("leaves out an empty trail and unknown details", () => {
    const graph = createArticleSchema({ ...post, as: "WebPage", description: "" })["@graph"];
    expect(graph).toHaveLength(1);
    expect(JSON.parse(JSON.stringify(graph[0]))).toEqual({
      "@id": `${post.url}#page`,
      "@type": "WebPage",
      headline: "Summer",
      isPartOf: { "@id": "https://ada.example/#website" },
      name: "Summer",
      url: post.url,
    });
  });
});
