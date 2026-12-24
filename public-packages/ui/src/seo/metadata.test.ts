import { describe, expect, it } from "vitest";

import { createPageMetadata } from "./metadata";

const page = {
  canonical: "https://ada.example/tr",
  description: "Work",
  siteName: "Ada",
  title: "Ada",
};

describe("createPageMetadata", () => {
  it("adds language alternates beside the canonical URL", () => {
    const languages = { en: "https://ada.example/", tr: "https://ada.example/tr" };
    expect(createPageMetadata({ ...page, languages }).alternates).toEqual({
      canonical: page.canonical,
      languages,
    });
    expect(createPageMetadata(page).alternates).toStrictEqual({ canonical: page.canonical });
  });
});
