import { describe, expect, it } from "vitest";

import { pageForgeSectionDraftSchema } from "@internal/types/page";

import { id, text } from "../../__mocks__/fixtures";
import { acceptsKind } from "../../document/sections/block-layout";
import { applySectionCommands } from "../../document/sections/commands";
import { readSection, serializeSection } from "../../document/sections/documents";
import { sectionReferences } from "../../document/sections/identity";
import { searchLayouts } from "./search-layouts";

const image = { bytes: 42, id: id(3), label: "Studio", status: "approved" } as const;
const blocked = { ...image, id: id(4), status: "revoked" } as const;

describe("Searchable card collections", () => {
  it("uses the reviewed labels and keeps all records independent of external sources", () => {
    const ids = new Set<string>();
    expect(searchLayouts([]).map(({ kind }) => kind)).toEqual([
      "Filtered index",
      "Filtered shop grid",
      "Search hero",
      "Searchable listings",
      "Public role cards",
      "Public role index",
    ]);
    for (const assets of [[blocked, image], [blocked], []]) {
      for (const { draft, kind } of searchLayouts(assets)) {
        const refs = sectionReferences(draft);
        expect(readSection(serializeSection(draft))).toEqual(draft);
        expect(refs.collectionId).toEqual([]);
        expect(refs.pageId).toEqual([]);
        expect(refs.assetId).toEqual(
          assets.includes(image) && !kind.startsWith("Public role") ? [image.id] : [],
        );
        for (const key of refs.id) {
          expect(ids.has(key)).toBe(false);
          ids.add(key);
        }
      }
    }
  });
  it.each(["Public role cards", "Public role index"])(
    "keeps the sample posting on the open role when reordering %s",
    (kind) => {
      const sample = searchLayouts([image]).find((entry) => entry.kind === kind);
      const group = sample?.draft.document.content[0];
      if (!sample || group?.kind !== "group") throw new Error(`Missing ${kind}`);
      const [open, closed] = group.children;
      if (open?.kind !== "card" || closed?.kind !== "card") throw new Error("Missing roles");
      expect(group.collection).toBe("filtered-index");
      expect(open.description).toBe("Open roles");
      expect(open.actions).toMatchObject([{ disabled: true, label: "View sample posting" }]);
      expect(serializeSection(sample.draft)).not.toMatch(/https?:|assetId|collectionId|binding/);
      expect(closed.description).toBe("Closed");
      expect(closed.body).toContain("Applications are closed.");
      expect(closed.actions).toBeUndefined();
      expect(open.body?.includes("editorial work")).toBe(kind === "Public role cards");
      const reordered = applySectionCommands(sample.draft, [
        { id: closed.id, index: 0, parentId: group.id, type: "move" },
      ]);
      expect(readSection(serializeSection(reordered)).document.content[0]).toMatchObject({
        children: [closed, open],
      });
    },
  );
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
