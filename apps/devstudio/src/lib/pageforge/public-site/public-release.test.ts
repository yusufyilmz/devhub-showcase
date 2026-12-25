import { describe, expect, it, vi } from "vitest";

import { instantiatePageForgeTemplate } from "@internal/pageforge/templates";
import { pageForgePageReaderSchema } from "@internal/types";

import {
  generatePublicSiteMetadata,
  hasPublicSite,
} from "@/components/pageforge/public-site/PublicSitePage";

import { getPublicPageForgePresentation, getPublicRelease } from "./public-release";

const { collection, read } = vi.hoisted(() => ({ collection: vi.fn(), read: vi.fn() }));
vi.mock("@internal/lib/services/pageforge-releases", () => ({ readPageForgeRelease: read }));
vi.mock("./public-collection", () => ({ getPublicCollection: collection }));
vi.mock("../access/builder-access", () => ({ isPageForgeEnabled: () => true }));
vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NOT_FOUND");
  },
}));

const [page] = instantiatePageForgeTemplate({
  choices: ["intro"],
  home: "intro",
  key: "portfolio@1",
  title: "Sample site",
}).pages;
if (!page) throw new Error("Missing sample homepage");
const home = {
  content: pageForgePageReaderSchema.parse({ document: page.document, sections: page.sections }),
  settings: { language: "tr" },
};

describe("public PageForge readers", () => {
  it("uses the saved language and content of supported original and grouped pages", async () => {
    const about = {
      content: { document: { groups: [], schemaVersion: 2, title: "About" }, sections: [] },
      locale: "en",
    };
    read.mockImplementation(async (_, path) => (path ? about : home));
    await expect(getPublicRelease("sample", "")).resolves.toEqual({ ...home, handle: "sample" });
    await expect(getPublicRelease("sample", "about")).resolves.toEqual({
      ...about,
      handle: "sample",
    });
    await expect(getPublicPageForgePresentation("/sample")).resolves.toEqual({
      documentLanguage: "tr",
    });
    await expect(getPublicPageForgePresentation("/sample/about")).resolves.toEqual({
      documentLanguage: "en",
    });
  });

  it("keeps an unreadable homepage distinct from an absent site for the portfolio route", async () => {
    read.mockImplementation(async () =>
      pageForgePageReaderSchema.parse({
        ...home.content,
        document: { ...home.content.document, schemaVersion: 3 },
      }),
    );
    await expect(hasPublicSite("sample")).rejects.toThrow("NOT_FOUND");
    await expect(getPublicPageForgePresentation("/sample")).resolves.toEqual({
      documentLanguage: "en",
    });
    read.mockResolvedValue(null);
    await expect(hasPublicSite("sample")).resolves.toBe(false);
    await expect(getPublicPageForgePresentation("/sample")).resolves.toBeNull();
  });

  it("does not substitute a collection when a section version is unreadable", async () => {
    read.mockImplementation(async (_, path) => {
      if (!path) return home;
      return pageForgePageReaderSchema.parse({
        ...home.content,
        sections: home.content.sections.map((section) => ({
          ...section,
          document: { ...section.document, schemaVersion: 3 },
        })),
      });
    });
    await expect(
      generatePublicSiteMetadata({
        params: Promise.resolve({ handle: "sample", path: ["about"] }),
        searchParams: Promise.resolve({}),
      }),
    ).rejects.toThrow("NOT_FOUND");
    expect(collection).not.toHaveBeenCalled();
    await expect(getPublicPageForgePresentation("/sample/about")).resolves.toEqual({
      documentLanguage: "tr",
    });
  });

  it("does not mask service failures as missing pages", async () => {
    const error = new Error("Unavailable");
    read.mockRejectedValue(error);
    await expect(getPublicPageForgePresentation("/sample")).rejects.toBe(error);
    await expect(getPublicRelease("sample", "")).rejects.toBe(error);
  });
});
