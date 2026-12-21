import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import type { ProfileSnapshot } from "@internal/types";
import { portfolioTypes, profileSchema } from "@internal/types";

import {
  examplePath,
  exampleViewProfile,
  getExampleForPath,
  portfolioExamples,
} from "@/features/platform/examples/data";
import { getPagePresentation } from "@/features/site/services/get-presentation";

describe("Platform appearance", () => {
  it.each([
    "/",
    "/tr",
    "/login",
    "/auth/privacy",
    "/auth/terms",
    "/studio",
    "/studio/sites/new",
    "/portfolios/examples",
    "/ada/access",
  ])("defaults platform-owned %s to the dark Platform palette", (path) => {
    expect(getPagePresentation(path, true, null)).toMatchObject({
      defaultMode: "dark",
      defaultTheme: "platform",
    });
  });

  it.each([
    "/ada",
    "/ada/chat",
    "/ada/fitness",
    "/ada/calendar",
    "/studio-engineer",
    "/portfolios/examples/maya-chen",
    "/studio/sites/site/pages/home/preview",
  ])("preserves the prior viewer fallback on %s", (path) => {
    expect(getPagePresentation(path, false, null)).toMatchObject({ defaultMode: "light" });
    expect(getPagePresentation(path, false, null).defaultTheme).toBeUndefined();
  });

  it.each(["system", "dark", "light"] as const)(
    "uses the published portfolio's %s mode for the first paint",
    (defaultTheme) => {
      const snapshot = {
        profile: { appearance: { accent: "violet", defaultTheme, theme: "paper" } },
      } as ProfileSnapshot;
      expect(getPagePresentation("/ada", false, snapshot)).toMatchObject({
        defaultMode: defaultTheme,
        defaultTheme: undefined,
        portfolioTheme: "paper",
      });
      expect(getPagePresentation("/studio", true, snapshot).defaultMode).toBe("dark");
    },
  );
});

describe("Examples", () => {
  it("provides two valid, independent fictional profiles for every layout", () => {
    expect(portfolioExamples).toHaveLength(16);
    expect(new Set(portfolioExamples.map((item) => item.slug)).size).toBe(16);
    for (const type of portfolioTypes)
      expect(
        portfolioExamples.filter((item) => item.profile.portfolioType === type.id).length,
      ).toBeGreaterThanOrEqual(2);
    for (const item of portfolioExamples) {
      const parsed = profileSchema.safeParse(item.profile);
      expect(parsed.success, `${item.slug}: ${JSON.stringify(parsed.error?.issues)}`).toBe(true);
      expect(item.profile.email).toMatch(/@example.com$/);
      expect(item.profile.projects.every((project) => project.public)).toBe(true);
      for (const cover of Object.values(item.covers))
        expect(
          existsSync(
            fileURLToPath(new URL(`../../../../public/examples/${cover}`, import.meta.url)),
          ),
        ).toBe(true);
      expect(exampleViewProfile(item).cvUrl).toBe(`${examplePath(item.slug)}/cv.pdf`);
    }
  });
  it("scopes demos to the reserved existing namespace without claiming user names", () => {
    expect(getExampleForPath("/portfolios/examples/maya-chen")?.profile.name).toBe("Maya Chen");
    for (const path of [
      "/maya-chen",
      "/examples/maya-chen",
      "/portfolios/examples/missing",
      "/portfolios/examples/maya-chen/edit",
    ])
      expect(getExampleForPath(path)).toBeUndefined();
  });
  it("uses demo language and appearance without a saved profile and isolates theme storage", () => {
    const demo = getPagePresentation("/portfolios/examples/samir-kaya", true, null);
    expect(demo.documentLanguage).toBe("tr");
    expect(demo.portfolioTheme).toBe("graphite");
    expect(demo.storageKey).toBe("mydevstudio:theme:example-theme:samir-kaya");
    const home = getPagePresentation("/", true, null);
    expect(home.profile).toBeUndefined();
    expect(home.portfolioTheme).toBeUndefined();
    expect(home.storageKey).toBe("mydevstudio:theme");
  });
  it("keeps a public username that starts with studio off the private studio theme", () => {
    const snapshot = {
      profile: { appearance: { theme: "graphite" }, portfolioLanguage: "es" },
    } as ProfileSnapshot;
    expect(getPagePresentation("/studio-engineer", false, snapshot).documentLanguage).toBe("es");
    expect(getPagePresentation("/studio/jobs", false, snapshot).documentLanguage).toBe("en");
  });
});
