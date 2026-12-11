import { describe, expect, it } from "vitest";

import { pageForgeSectionSchema } from "./schema";
import {
  createPageForgeServicesComposition,
  pageForgeSectionCompositionSchema,
} from "./section-composition";
import type { PageForgeListSection } from "./types";

const sectionId = "10000000-0000-4000-8000-000000000001";
const groupId = "10000000-0000-4000-8000-000000000002";
const firstId = "10000000-0000-4000-8000-000000000003";
const secondId = "10000000-0000-4000-8000-000000000004";
const assetId = "10000000-0000-4000-8000-000000000005";

const legacy: PageForgeListSection = {
  body: "A focused set of services.",
  heading: "Our services",
  items: [
    { body: "Interviews and usability tests.", icon: "users", title: "Design research" },
    {
      highlight: true,
      meta: "From discovery",
      title: "Product design",
      url: "https://example.com/",
    },
  ],
  kind: "list",
  schemaVersion: 1,
};

function createServices() {
  return createPageForgeServicesComposition({
    groupId,
    itemIds: [firstId, secondId],
    section: { document: legacy, id: sectionId },
  });
}

describe("PageForge Services section composition", () => {
  it("preserves the section and authored item values when moving from a legacy list", () => {
    const composition = createServices();
    expect(composition.id).toBe(sectionId);
    expect(composition.document.header).toEqual({
      description: legacy.body,
      title: legacy.heading,
    });
    expect(composition.document.content).toEqual([
      {
        children: legacy.items.map((item, index) => ({
          id: [firstId, secondId][index],
          item,
          kind: "service",
        })),
        id: groupId,
        kind: "group",
        layout: "grid",
      },
    ]);
    expect(pageForgeSectionSchema.parse(legacy)).toEqual(legacy);
    expect(pageForgeSectionSchema.safeParse(composition.document).success).toBe(false);
  });

  it("round-trips an ordered Masonry layout and disabled Cover without discarding media", () => {
    const composition = createServices();
    const group = composition.document.content[0];
    const document = {
      ...composition.document,
      content: [{ ...group, layout: "masonry" }],
      cover: { alt: "Design samples", assetId, caption: "Recent work", enabled: false },
    };
    const roundTrip = pageForgeSectionCompositionSchema.parse(
      JSON.parse(JSON.stringify({ ...composition, document })),
    );
    expect(roundTrip.document).toEqual(document);
  });

  it("rejects duplicate IDs, unknown versions and a third authored group level", () => {
    const composition = createServices();
    for (const document of [
      { ...composition.document, schemaVersion: 9 },
      {
        ...composition.document,
        content: [{ id: sectionId, item: legacy.items[0], kind: "service" }],
      },
      {
        ...composition.document,
        content: [
          {
            children: [
              {
                children: [{ children: [], id: secondId, kind: "group", layout: "row" }],
                id: firstId,
                kind: "group",
                layout: "stack",
              },
            ],
            id: groupId,
            kind: "group",
            layout: "grid",
          },
        ],
      },
    ]) {
      expect(
        pageForgeSectionCompositionSchema.safeParse({ ...composition, document }).success,
      ).toBe(false);
    }
  });

  it("requires an explicit stable ID for every legacy service", () => {
    expect(() =>
      createPageForgeServicesComposition({
        groupId,
        itemIds: [firstId],
        section: { document: legacy, id: sectionId },
      }),
    ).toThrow(/one ID per legacy item/);
  });
});
