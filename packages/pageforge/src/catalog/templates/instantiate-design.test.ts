import { describe, expect, it } from "vitest";

import type { PageForgePageDraft } from "@internal/types/page";

import { designArtwork, instantiateStarterDesign } from "./instantiate-design";
import { starterArtwork } from "./starter-artwork";
import { fixtureId } from "./starter-kit";
import { pageForgeFinishedStarters, pageForgeStarters } from "./templates";

const siteHome = "10000000-0000-4000-8000-000000000101";
const siteMenu = "10000000-0000-4000-8000-000000000102";
const bothPages = new Map([
  [fixtureId(40), siteHome],
  [fixtureId(41), siteMenu],
]);

function designOf(id: string, key = "intro"): PageForgePageDraft {
  const page = pageForgeStarters.find((entry) => entry.id === id)?.pages.find((p) => p.key === key);
  if (!page?.design) throw new Error("Missing design");
  return page.design;
}
/** Every sample picture of a design, uploaded under a new id. */
function uploads(design: PageForgePageDraft) {
  return new Map(designArtwork(design).map((art) => [art.id, crypto.randomUUID() as string]));
}
const text = (page: PageForgePageDraft) => JSON.stringify(page);

describe("starter design for a new site", () => {
  it("lists each sample picture once, including row backgrounds and card pictures", () => {
    expect(designArtwork(designOf("restaurant-menu")).map(({ id }) => id)).toEqual([
      starterArtwork.oliveTable.id,
      starterArtwork.oliveDish.id,
      starterArtwork.oliveHearth.id,
    ]);
    expect(designArtwork(designOf("portfolio"))).toHaveLength(4);
  });

  it("gives every page its own ids, page links and pictures", () => {
    const design = designOf("restaurant-menu");
    const assets = uploads(design);
    const first = instantiateStarterDesign(design, { assets, pageIds: bothPages });
    const second = instantiateStarterDesign(design, { assets, pageIds: bothPages });
    expect(first.sections).toHaveLength(design.sections.length);
    expect(first.sections[0]?.id).not.toBe(second.sections[0]?.id);
    expect(text(first)).toContain(siteMenu);
    expect(text(first)).not.toMatch(/[45]0000000-0000-4000-8000-/);
    expect(first.document.groups[0]?.backgroundAssetId).toBe(
      assets.get(starterArtwork.oliveTable.id),
    );
  });

  it("leaves out buttons to pages the owner did not choose", () => {
    const design = designOf("restaurant-menu");
    const home = instantiateStarterDesign(design, {
      assets: uploads(design),
      pageIds: new Map([[fixtureId(40), siteHome]]),
    });
    expect(text(home)).not.toContain("See the menu");
    expect(text(home)).toContain("Opening hours");
  });

  it("keeps the words and drops the empty places when no picture could be uploaded", () => {
    const home = instantiateStarterDesign(designOf("restaurant-menu"), {
      assets: new Map(),
      pageIds: bothPages,
    });
    // The table band goes, and both picture columns give their row to the words beside them.
    expect(home.document.groups.map(({ slots }) => slots.length)).toEqual([1, 1, 1, 1]);
    expect(text(home)).toContain("Everything starts at the hearth.");
    expect(text(home)).not.toMatch(/assetId|backgroundAssetId/i);

    const work = instantiateStarterDesign(designOf("portfolio"), {
      assets: new Map(),
      pageIds: new Map([
        [fixtureId(10), siteHome],
        [fixtureId(11), siteMenu],
      ]),
    });
    expect(text(work)).toContain("Corner Press");
    expect(text(work)).not.toContain("assetId");
  });

  it("does not change the catalog's own copy", () => {
    const design = designOf("restaurant-menu");
    const before = structuredClone(design);
    instantiateStarterDesign(design, { assets: new Map(), pageIds: new Map() });
    expect(design).toEqual(before);
  });
});

describe("finished starters", () => {
  it("are the ones with a design for every page", () => {
    expect(pageForgeFinishedStarters.map(({ id }) => id).sort()).toEqual([
      "local-service",
      "portfolio",
      "restaurant-menu",
    ]);
  });
});
