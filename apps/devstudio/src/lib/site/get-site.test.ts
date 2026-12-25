import { describe, expect, it } from "vitest";

import {
  createHomeMetadata,
  isPlatformPath,
  isStudioPath,
  platformMetadata,
  platformStructuredData,
} from "./get-site";

describe("platform route classification", () => {
  it("skips personal profile loads on platform and Studio shell routes", () => {
    for (const path of [
      "/",
      "/login",
      "/auth/privacy",
      "/auth/terms",
      "/studio",
      "/studio/jobs",
      "/studio/billing",
      "/studio/trello",
      "/studio/calendar",
      "/studio/chat",
      "/studio/portfolios",
      "/studio/reviews",
      "/portfolios/examples/maya-chen",
    ]) {
      expect(isPlatformPath(path), path).toBe(true);
    }
  });

  it("preserves public portfolio and editor routing", () => {
    for (const path of ["/ada", "/ada/edit", "/studio-engineer", "/studio-engineer/edit"]) {
      expect(isPlatformPath(path), path).toBe(false);
    }
    // Public access/chat are already platform routes; do not rewrite their lookup path here.
    expect(isPlatformPath("/ada/chat")).toBe(true);
    expect(isPlatformPath("/ada/access")).toBe(true);
    expect(isPlatformPath("/tr")).toBe(true);
    expect(isStudioPath("/studio-engineer")).toBe(false);
  });
});

describe("platform search metadata", () => {
  it("leaves the canonical URL to each page", () => {
    expect(platformMetadata.alternates).toBeUndefined();
    expect(platformMetadata.openGraph?.url).toBeUndefined();
  });

  it("gives each home language its own canonical and both alternates", () => {
    const english = createHomeMetadata("en");
    const turkish = createHomeMetadata("tr");
    const languages = english.alternates?.languages as Record<string, string>;
    expect(languages.tr).toBe(new URL("/tr", languages.en).href);
    expect(languages["x-default"]).toBe(languages.en);
    expect(english.alternates?.canonical).toBe(languages.en);
    expect(turkish.alternates).toEqual({ canonical: languages.tr, languages });
    expect(turkish.openGraph).toMatchObject({ locale: "tr_TR", url: languages.tr });
    expect(turkish.description).not.toBe(english.description);
  });

  it("describes the platform website and its organization", () => {
    expect(platformStructuredData["@graph"].map((node) => node["@type"])).toEqual([
      "WebSite",
      "Organization",
    ]);
  });
});
