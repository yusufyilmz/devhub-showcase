import { describe, expect, it } from "vitest";

import { pageForgeSectionDraftSchema } from "@shared/types/page";

import { id, text } from "../__mocks__/fixtures";
import { acceptsKind } from "./block-layout";
import { applySectionCommands } from "./commands";
import { readSection, serializeSection } from "./documents";
import { sectionReferences } from "./identity";
import { searchLayouts } from "./search-layouts";

const image = { bytes: 42, id: id(3), label: "Studio", status: "approved" } as const;
const blocked = { ...image, id: id(4), status: "revoked" } as const;

describe("Searchable card collections", () => {
  it("uses the four reviewed labels and keeps all records independent of external sources", () => {
    const ids = new Set<string>();
    expect(searchLayouts([]).map(({ kind }) => kind)).toEqual([
      "Filtered index",
      "Filtered shop grid",
      "Search hero",
      "Searchable listings",
    ]);
    for (const assets of [[blocked, image], [blocked], []]) {
      for (const { draft } of searchLayouts(assets)) {
        const refs = sectionReferences(draft);
        expect(readSection(serializeSection(draft))).toEqual(draft);
        expect(refs.collectionId).toEqual([]);
        expect(refs.pageId).toEqual([]);
        expect(refs.assetId).toEqual(assets.includes(image) ? [image.id] : []);
        for (const key of refs.id) {
          expect(ids.has(key)).toBe(false);
          ids.add(key);
        }
      }
    }
  });
  it("accepts cards only and retains identity, copy and ordering through layout changes", () => {
    for (const { draft } of searchLayouts([image])) {
      const group = draft.document.content[0];
      if (group?.kind !== "group") throw new Error("Missing searchable group");
      expect(acceptsKind(group, "card")).toBe(true);
      expect(acceptsKind(group, "service")).toBe(false);
      expect(acceptsKind(group, "text")).toBe(false);
      expect(group.children.length).toBeGreaterThan(1);
      const changed = applySectionCommands(draft, [
        { id: group.id, settings: { collection: "filtered-grid", layout: "grid" }, type: "layout" },
        {
          id: group.id,
          settings: { collection: "search-listings", layout: "stack" },
          type: "layout",
        },
      ]);
      expect(readSection(serializeSection(changed)).document.content[0]).toMatchObject({
        children: group.children,
        collection: "search-listings",
        id: group.id,
      });
      for (const bad of [text(7), { id: id(8), item: { title: "Invalid" }, kind: "service" }]) {
        expect(
          pageForgeSectionDraftSchema.safeParse({
            ...draft,
            document: {
              ...draft.document,
              content: [{ ...group, children: [bad] }],
            },
          }).success,
        ).toBe(false);
      }
    }
  });
});
