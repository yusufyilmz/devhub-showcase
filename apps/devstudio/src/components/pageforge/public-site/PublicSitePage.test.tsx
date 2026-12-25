import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it, vi } from "vitest";

import type { CollectionQuery } from "@/lib/pageforge/public-site/public-collection";

import PublicSitePage, { generatePublicSiteMetadata } from "./PublicSitePage";

vi.mock("next/navigation", () => ({
  redirect: (url: string) => {
    throw new Error(url);
  },
}));
const { getRelease } = vi.hoisted(() => ({
  getRelease: vi.fn(async (): Promise<unknown> => null),
}));
vi.mock("../../../lib/pageforge/public-site/public-release", () => ({
  getPublicRelease: getRelease,
}));
vi.mock("@internal/pageforge/renderer", () => ({
  PageDocument: () => null,
  PageForgeCollectionList: () => null,
}));
vi.mock("@internal/lib/services/pageforge-drafts", () => ({
  getPageForgeDrafts: async () => ({ listSites: async () => [] }),
}));
vi.mock("./PublicCollectionView", () => ({ PublicCollectionView: () => null }));
vi.mock("@internal/pageforge/site-builder", () => ({ ReportPageForgeSite: () => null }));
vi.mock("../../../lib/pageforge/access/builder-access", () => ({ isPageForgeEnabled: () => true }));
vi.mock("../../../lib/pageforge/publishing/domain-routing", () => ({
  getPageForgeCustomOrigin: async () => "https://new.example",
  pageForgePublicUrl: (_handle: string, path: string, origin: string) => new URL(path, origin).href,
}));
vi.mock("@internal/lib/services/pageforge-collections", () => ({
  readPageForgeCollection: async (
    _handle: string,
    slug: string,
    entry: string | undefined,
    _tag: string,
    page: number,
  ) => ({
    entries: entry ? [{ byline: "Ada", slug: entry, summary: "Warm days", title: "Summer" }] : [],
    handle: "new-owner",
    kind: "post",
    page,
    settings: { title: "Ada's site" },
    slug,
    title: "Journal",
  }),
}));

function metadata(query: CollectionQuery, handle = "old-owner", path = ["journal"]) {
  return generatePublicSiteMetadata({
    params: Promise.resolve({ handle, path }),
    searchParams: Promise.resolve(query),
  });
}

describe("public collection aliases", () => {
  it("preserves validated list filters and keeps the metadata canonical clean", async () => {
    const query = { page: "02", tag: "new-work" };
    await expect(metadata(query)).rejects.toThrow(
      /^https:\/\/new\.example\/journal\?tag=new-work&page=2$/,
    );
    await expect(metadata(query, "new-owner")).resolves.toMatchObject({
      alternates: { canonical: "https://new.example/journal" },
    });
  });

  it("drops invalid and duplicate filters and ignores detail queries", async () => {
    await expect(metadata({ page: "-2", tag: ["art", "work"] })).rejects.toThrow(
      /^https:\/\/new\.example\/journal$/,
    );
    await expect(metadata({ page: "99", tag: "art&other=1" })).rejects.toThrow(
      /^https:\/\/new\.example\/journal\?page=42$/,
    );
    await expect(
      metadata({ page: "2", tag: "art" }, "old-owner", ["journal", "summer"]),
    ).rejects.toThrow(/^https:\/\/new\.example\/journal\/summer$/);
  });
});

function structuredData(html: string) {
  return [...html.matchAll(/ld\+json">(.*?)<\/script>/g)].map((match) =>
    JSON.parse(match[1] ?? ""),
  );
}

describe("public page structured data", () => {
  it("names the published page and its place in the site", async () => {
    getRelease.mockResolvedValue({
      alternates: {},
      collections: [],
      content: { document: { title: "About" }, sections: [] },
      handle: "new-owner",
      path: "about",
      routes: [],
      settings: { language: "en", title: "Ada's site" },
    });
    const html = renderToStaticMarkup(
      await PublicSitePage({
        params: Promise.resolve({ handle: "new-owner", path: ["about"] }),
        searchParams: Promise.resolve({}),
      }),
    );
    getRelease.mockResolvedValue(null);
    const [site, page] = structuredData(html);
    expect(site["@graph"][0]).toMatchObject({ "@type": "WebSite", inLanguage: "en" });
    expect(page["@graph"][0]).toMatchObject({ "@type": "WebPage", headline: "About" });
    expect(page["@graph"][1]["@type"]).toBe("BreadcrumbList");
  });
});

describe("public collection structured data", () => {
  it("links an entry to its site, author and breadcrumb trail", async () => {
    const html = renderToStaticMarkup(
      await PublicSitePage({
        params: Promise.resolve({ handle: "new-owner", path: ["journal", "summer"] }),
        searchParams: Promise.resolve({}),
      }),
    );
    const [site, article] = structuredData(html);
    expect(site["@graph"][0]).toMatchObject({ "@type": "WebSite", name: "Ada's site" });
    expect(article["@graph"][0]).toMatchObject({
      "@type": "BlogPosting",
      author: { name: "Ada" },
      headline: "Summer",
      url: "https://new.example/journal/summer",
    });
    expect(article["@graph"][1].itemListElement.map((item: { item: string }) => item.item)).toEqual(
      ["https://new.example/", "https://new.example/journal", "https://new.example/journal/summer"],
    );
  });
});
