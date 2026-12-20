import { describe, expect, it, vi } from "vitest";

import { generatePublicSiteMetadata } from "./PublicSitePage";
import type { CollectionQuery } from "./public-collection";

vi.mock("next/navigation", () => ({
  redirect: (url: string) => {
    throw new Error(url);
  },
}));
vi.mock("./public-release", () => ({ getPublicRelease: async () => null }));
vi.mock("../access/builder-access", () => ({ isPageForgeEnabled: () => true }));
vi.mock("../publishing/domain-routing", () => ({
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
    entries: entry ? [{ slug: entry }] : [],
    handle: "new-owner",
    page,
    slug,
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
