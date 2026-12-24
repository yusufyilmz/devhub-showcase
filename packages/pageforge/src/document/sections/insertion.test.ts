import { describe, expect, it } from "vitest";

import { id, services } from "../../__mocks__/fixtures";
import { createSection } from "./documents";
import { confirmInsertion, contentPosition, prepareInsertion } from "./insertion";

const placement = (n: number) => ({
  id: id(n),
  presentation: {
    surface: "plain" as const,
    variant: "prose" as const,
    width: "contained" as const,
  },
  region: "main" as const,
  sectionId: id(50 + n),
  visible: true,
});
const host = {
  page: {
    layout: "flow" as const,
    placements: [placement(1), placement(2)],
    schemaVersion: 1 as const,
    title: "Page",
  },
  pageId: id(92),
  revision: 1,
  siteId: id(91),
};
const next = () =>
  prepareInsertion(host, {
    afterPlacementId: id(1),
    placementId: id(10),
    region: "main",
    section: createSection(id(11)),
  });
describe("Contextual section insertion", () => {
  it("checks existing descendant IDs supplied by the page owner", () => {
    const section = createSection(id(11));
    section.document.content.push({ body: "X", id: id(61), kind: "text" });
    const input = { placementId: id(10), region: "main" as const, section };
    const current = { ...host, reservedIds: [id(61)] };
    expect(() => prepareInsertion(current, input)).toThrow();
  });
  it("inserts after a stable sibling and rejects an anchor in a different group", () => {
    expect(contentPosition(services(), id(2), id(3))).toEqual({ index: 1, parentId: id(2) });
    expect(contentPosition(services(), id(2))).toEqual({ index: 2, parentId: id(2) });
    expect(() => contentPosition(services(), null, id(3))).toThrow();
  });
  it("rechecks the eligibility of proposed assets at insertion", () => {
    const section = createSection(id(11));
    section.document.cover = { alt: "Table", assetId: id(60), enabled: false };
    const input = { placementId: id(10), region: "main" as const, section };
    const eligible = { ...host, assets: [id(60)], collections: [], pages: [] };
    const proposal = prepareInsertion(eligible, input);
    expect(() => confirmInsertion({ ...eligible, assets: [] }, proposal)).toThrow();
    expect(() => confirmInsertion(host, proposal)).toThrow();
  });
  it("resolves the selected position at confirmation, without applying a preview", () => {
    const proposal = next();
    expect(host.page.placements).toHaveLength(2);
    expect(confirmInsertion(host, proposal)).toMatchObject({
      index: 1,
      placementId: id(10),
      region: "main",
      section: { id: id(11) },
    });
    const empty = { ...host, page: { ...host.page, placements: [] } };
    const input = { placementId: id(10), region: "main" as const, section: createSection(id(11)) };
    expect(confirmInsertion(empty, prepareInsertion(empty, input)).index).toBe(0);
    expect(confirmInsertion(host, prepareInsertion(host, input)).index).toBe(2);
  });
  it("rejects switched pages, stale selection, illegal regions and repeated IDs", () => {
    for (const changed of [
      { pageId: id(93) },
      { siteId: id(94) },
      { revision: 2 },
      { page: { ...host.page, placements: [] } },
      { page: { ...host.page, placements: [...host.page.placements, placement(10)] } },
    ]) {
      expect(() => confirmInsertion({ ...host, ...changed }, next())).toThrow();
    }
    expect(() => prepareInsertion(host, { ...next().input, region: "aside" })).toThrow();
  });
});
