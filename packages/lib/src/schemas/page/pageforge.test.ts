import { describe, expect, it } from "vitest";

import * as schemas from "./pageforge";

const home = "10000000-0000-4000-8000-000000000001";
const about = "10000000-0000-4000-8000-000000000002";
const sectionId = "10000000-0000-4000-8000-000000000003";
const placementId = "10000000-0000-4000-8000-000000000004";

const placement = {
  id: placementId,
  presentation: { surface: "plain", variant: "prose", width: "reading" },
  region: "main",
  sectionId,
  visible: true,
};

function fixture() {
  const homePage = {
    document: { layout: "flow", placements: [placement], schemaVersion: 1, title: "Home" },
    id: home,
    sections: [{ document: { body: "Welcome!", kind: "text", schemaVersion: 1 }, id: sectionId }],
    slug: "home",
  };
  const aboutPage = {
    document: {
      layout: "split-scroll",
      placements: [] as (typeof placement)[],
      schemaVersion: 1,
      title: "About",
    },
    id: about,
    sections: [],
    slug: "about",
  };
  return {
    pages: [homePage, aboutPage] as const,
    settings: {
      homePageId: home,
      navigation: [home, about],
      schemaVersion: 1,
      theme: "system",
      title: "Studio",
    },
  };
}

describe("PageForge documents", () => {
  it("normalizes public handles and rejects platform reservations before persistence", () => {
    expect(schemas.pageForgeHandleSchema.parse("  Olive-Kitchen  ")).toBe("olive-kitchen");
    expect(schemas.pageForgeHandleSchema.safeParse("Studio").success).toBe(false);
    expect(schemas.pageForgeHandleSchema.safeParse("portfolios").success).toBe(false);
  });

  it("reserves compatibility and locale paths while leaving app defaults available for pages", () => {
    for (const slug of schemas.reservedPagePaths) {
      expect(schemas.pageForgeAuthoringSlugSchema.safeParse(slug).success, slug).toBe(false);
    }
    for (const slug of ["calendar", "tasks", "fitness", "boards", "assistant", "jobs"]) {
      expect(schemas.pageForgeAuthoringSlugSchema.parse(slug)).toBe(slug);
    }
    expect(schemas.pageForgeSlugSchema.parse("tr")).toBe("tr");
  });

  it("round-trips an ordered multi-page site with independent sections", () => {
    expect("pageForgeSiteSchema" in schemas).toBe(true);
    const input = fixture();
    expect(schemas.pageForgeSiteSchema.parse(JSON.parse(JSON.stringify(input)))).toEqual(input);
  });

  it("upgrades the prior document shapes to the current version", () => {
    expect(
      schemas.pageForgeSettingsSchema.parse({
        homePageId: home,
        navigation: [home],
        schemaVersion: 0,
        title: "Studio",
      }),
    ).toMatchObject({ schemaVersion: 1, theme: "system" });
    expect(
      schemas.pageForgePageSchema.parse({
        layout: "flow",
        placements: [placement],
        schemaVersion: 0,
        title: "Home",
      }),
    ).toMatchObject({ schemaVersion: 1 });
    expect(
      schemas.pageForgeSectionSchema.parse({ kind: "text", schemaVersion: 0, text: "Welcome!" }),
    ).toEqual({ body: "Welcome!", kind: "text", schemaVersion: 1 });
  });

  it("rejects unknown versions and kinds, unsupported variants, and oversized pages", () => {
    expect(
      schemas.pageForgeSectionSchema.safeParse({ body: "x", kind: "text", schemaVersion: 2 })
        .success,
    ).toBe(false);
    expect(
      schemas.pageForgeSectionSchema.safeParse({ kind: "other", schemaVersion: 1 }).success,
    ).toBe(false);
    const input = fixture();
    input.pages[0].document.placements = [
      { ...placement, presentation: { ...placement.presentation, variant: "centered" } },
    ];
    expect(schemas.pageForgeSiteSchema.safeParse(input).success).toBe(false);
    input.pages[0].document.placements = Array.from({ length: 81 }, () => placement);
    expect(schemas.pageForgeSiteSchema.safeParse(input).success).toBe(false);
  });

  it("rejects script URLs and measures the total page and section bytes", () => {
    expect(
      schemas.pageForgeSectionSchema.safeParse({
        destination: { type: "external", url: "javascript:alert(1)" },
        kind: "cta",
        label: "Open",
        schemaVersion: 1,
      }).success,
    ).toBe(false);

    const placements = Array.from({ length: 24 }, () => ({
      ...placement,
      id: crypto.randomUUID(),
      sectionId: crypto.randomUUID(),
    }));
    const result = schemas.pageForgePageContentSchema.safeParse({
      document: { ...fixture().pages[0].document, placements },
      sections: placements.map(({ sectionId }) => ({
        document: { body: "é".repeat(6000), kind: "text", schemaVersion: 1 },
        id: sectionId,
      })),
    });
    expect(result.success).toBe(false);
    expect(result.error?.issues).toContainEqual(
      expect.objectContaining({
        message: expect.stringContaining("250000 bytes"),
        path: ["document"],
      }),
    );
  });

  it("rejects placements pointing outside their page, duplicate placements, and foreign navigation", () => {
    const input = fixture();
    input.pages[1].document.placements = [placement];
    expect(schemas.pageForgeSiteSchema.safeParse(input).success).toBe(false);
    input.pages[1].document.placements = [];
    input.pages[0].document.placements = [placement, placement];
    expect(schemas.pageForgeSiteSchema.safeParse(input).success).toBe(false);
    input.pages[0].document.placements = [placement];
    input.settings.navigation = [sectionId];
    expect(schemas.pageForgeSiteSchema.safeParse(input).success).toBe(false);
  });
});
