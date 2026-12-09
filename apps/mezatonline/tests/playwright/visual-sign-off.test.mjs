import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import {
  buildSignOffMatrix,
  colorSchemes,
  comparePerformance,
  compositeOver,
  consoleProblems,
  contentFitsFrame,
  contrastRatio,
  heroViewports,
  isHydrationError,
  longHeroCopy,
  messageAt,
  pageSurfaces,
  paletteSample,
  parseCssColor,
  patchIsBusy,
  performanceBudgets,
  projectLocales,
  rectanglesOverlap,
  requiredContrast,
  routeCoverage,
  runsHeroMatrix,
  screenshotName,
  signOffChecks,
  signOffVisits,
  snapshotViewports,
  transitionsAreInstant,
  uncoveredSurfaceIds,
  unknownVisitIds,
} from "./visual-sign-off.mjs";

const root = fileURLToPath(new URL("../..", import.meta.url));

function pageFiles() {
  const found = [];
  const visit = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) visit(path);
      else if (entry.name === "page.tsx") found.push(relative(root, path).split("\\").join("/"));
    }
  };
  visit(join(root, "app"));
  return found.sort();
}

describe("visual sign-off", () => {
  it("covers every route page and no retired route", () => {
    expect(routeCoverage(pageFiles())).toEqual({ extra: [], missing: [] });
    expect(pageSurfaces).toHaveLength(pageFiles().length);
  });

  it("snapshots mobile, tablet and desktop in light and dark, plus the hero widths", () => {
    expect(snapshotViewports.map((viewport) => viewport.width)).toEqual([320, 768, 1280]);
    expect(heroViewports.map((viewport) => viewport.width)).toEqual([360, 390, 768, 1280, 1536]);
    expect(colorSchemes).toEqual(["light", "dark"]);
    expect(paletteSample.map((palette) => palette.id)).toEqual(["emerald", "indigo"]);
    const appearance = readFileSync(join(root, "app/lib/appearance.ts"), "utf8");
    for (const palette of paletteSample) {
      expect(appearance).toContain(`id: "${palette.id}"`);
      expect(appearance).toContain(`label: "${palette.label}"`);
    }
    const playwright = readFileSync(join(root, "playwright.config.mjs"), "utf8");
    expect(playwright).toContain('name: "tablet-light"');
    expect(playwright).toContain('name: "tablet-dark"');
    expect(playwright).toContain("width: 320");
    expect(playwright).toContain("width: 768");
    expect(playwright).toContain("homepage-hero.spec.mjs");
    const scripts = readFileSync(join(root, "package.json"), "utf8");
    expect(scripts).toContain("--project='tablet-*'");
  });

  it("selects locales and the hero matrix by project", () => {
    expect(projectLocales("desktop-light")).toEqual(["en", "tr"]);
    expect(projectLocales("mobile-dark")).toEqual(["en"]);
    expect(runsHeroMatrix("desktop-dark")).toBe(true);
    expect(runsHeroMatrix("tablet-light")).toBe(false);
  });

  it("measures WCAG contrast, including translucent text over a photo pixel", () => {
    expect(contrastRatio("#ffffff", "#000000")).toBeCloseTo(21, 1);
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 1);
    expect(contrastRatio("#767676", "#ffffff")).toBeCloseTo(4.54, 1);
    expect(contrastRatio("#ffffff", "#ffffff")).toBeCloseTo(1, 2);
    const ink = compositeOver(parseCssColor("#ffffff"), parseCssColor("#000000"), 0.5);
    expect(ink).toEqual({ alpha: 1, b: 128, g: 128, r: 128 });
    expect(requiredContrast({ fontSizePx: 16, fontWeight: 400 })).toBe(4.5);
    expect(requiredContrast({ fontSizePx: 24, fontWeight: 400 })).toBe(3);
    expect(requiredContrast({ fontSizePx: 18.66, fontWeight: 700 })).toBe(3);
    expect(requiredContrast({ fontSizePx: 18, fontWeight: 700 })).toBe(4.5);
  });

  it("detects overlapping copy, clipped frames, busy patches and instant motion", () => {
    const card = { height: 20, width: 20, x: 0, y: 0 };
    expect(rectanglesOverlap(card, { height: 20, width: 20, x: 10, y: 10 })).toBe(true);
    expect(rectanglesOverlap(card, { height: 20, width: 20, x: 20, y: 0 })).toBe(false);
    expect(contentFitsFrame(card, { height: 40, width: 40, x: 0, y: 0 })).toBe(true);
    expect(contentFitsFrame(card, { height: 10, width: 40, x: 0, y: 0 })).toBe(false);
    expect(patchIsBusy([{ b: 10, g: 10, r: 10 }])).toBe(false);
    expect(
      patchIsBusy([
        { b: 0, g: 0, r: 0 },
        { b: 255, g: 255, r: 255 },
      ]),
    ).toBe(true);
    expect(transitionsAreInstant("0s")).toBe(true);
    expect(transitionsAreInstant("0s, 0s")).toBe(true);
    expect(transitionsAreInstant("150ms")).toBe(false);
    expect(longHeroCopy.punchline.length).toBeGreaterThan("Real bids.".length);
  });

  it("compares CLS with the review and fail budgets", () => {
    expect(performanceBudgets).toEqual({ clsFail: 0.25, clsReview: 0.1 });
    expect(comparePerformance({ cls: 0.05 })).toEqual({
      clsStatus: "pass",
      withinFailBudget: true,
    });
    expect(comparePerformance({ cls: 0.15 })).toEqual({
      clsStatus: "review",
      withinFailBudget: true,
    });
    expect(comparePerformance({ cls: 0.3 })).toEqual({
      clsStatus: "fail",
      withinFailBudget: false,
    });
    expect(comparePerformance({ cls: Number.NaN }).withinFailBudget).toBe(false);
  });

  it("separates hydration failures from other console errors", () => {
    expect(isHydrationError("Hydration failed because the server HTML did not match")).toBe(true);
    expect(isHydrationError("Failed to load resource")).toBe(false);
    expect(consoleProblems(["Hydration failed", "Failed to load resource"])).toEqual({
      errors: ["Failed to load resource"],
      hydration: ["Hydration failed"],
    });
  });

  it("gives every surface a visit, a screenshot name and a sign-off row", () => {
    expect(uncoveredSurfaceIds()).toEqual([]);
    expect(unknownVisitIds()).toEqual([]);
    expect(new Set(signOffVisits.map((visit) => visit.auth))).toEqual(
      new Set(["admin", "guest", "member"]),
    );
    expect(screenshotName({ id: "home", state: "success" }, "tr")).toBe("home-success-tr.png");
    const matrix = buildSignOffMatrix();
    expect(signOffChecks).toEqual(
      expect.arrayContaining([
        "audience",
        "cls",
        "console",
        "contrast",
        "focus",
        "hydration",
        "keyboard",
        "locale",
        "mobileNavigation",
        "reducedMotion",
        "screenshot",
        "states",
      ]),
    );
    expect(matrix).toHaveLength(pageSurfaces.length);
    expect(matrix[0].checks).toEqual(
      Object.fromEntries(signOffChecks.map((check) => [check, "required"])),
    );
    expect(messageAt({ catalog: { empty: "None" } }, ["catalog", "empty"])).toBe("None");
  });

  it("records every surface in the review guide", () => {
    const doc = readFileSync(join(root, "docs/testing/manual/visual-sign-off.md"), "utf8");
    for (const surface of pageSurfaces) {
      expect(doc).toContain(`\`${surface.id}\``);
      if (surface.manual) expect(doc).toContain(surface.manual);
    }
    expect(doc).toContain("## Route review matrix");
    expect(doc).toContain("## Sign-off checklist");
    expect(doc).toContain("0.25");
    expect(doc).toContain("[testing guide](../../testing.md)");
  });
});
