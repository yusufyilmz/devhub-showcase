import { describe, expect, it } from "vitest";

import { pageForgeSectionBackgroundSchema } from "@internal/types/page";

import { id } from "../../__mocks__/fixtures";
import { applySectionCommands } from "../../document/sections/commands";
import { readSection, serializeSection } from "../../document/sections/documents";
import { checkSectionReferences, sectionReferences } from "../../document/sections/identity";
import { motionLayouts } from "./motion-layouts";

const poster = { bytes: 42, id: id(1), label: "Dawn", status: "approved" } as const;
const revoked = { ...poster, id: id(2), status: "revoked" } as const;

describe("Motion backgrounds", () => {
  it("uses only the built-in video or GIF, with an optional approved poster", () => {
    const layouts = motionLayouts([revoked, poster]);
    expect(layouts.map(({ kind }) => kind)).toEqual(["Video hero", "GIF hero"]);
    for (const { draft } of layouts) {
      expect(readSection(serializeSection(draft))).toEqual(draft);
      expect(sectionReferences(draft).assetId).toEqual([poster.id]);
      expect(() => checkSectionReferences(draft, { assets: [] })).toThrow();
      expect(() => checkSectionReferences(draft, { assets: [poster.id] })).not.toThrow();
      const reset = applySectionCommands(draft, [
        { field: "background", key: "motionMedia", type: "reset" },
      ]);
      expect(sectionReferences(reset).assetId).toEqual([]);
      expect(reset.document.header).toEqual(draft.document.header);
    }
    for (const { draft } of motionLayouts([revoked])) {
      expect(sectionReferences(draft).assetId).toEqual([]);
      expect(draft.document.background?.motionMedia).toBeDefined();
    }
  });

  it("rejects arbitrary sources, invalid poster references and extra fields", () => {
    for (const motionMedia of [
      { kind: "video", url: "https://example.com/movie.webm" },
      { assetId: "/images/unknown.gif", kind: "gif" },
      { kind: "embed" },
      { autoplay: true, kind: "video" },
      { kind: "gif", poster: "https://example.com/hero.png" },
    ])
      expect(pageForgeSectionBackgroundSchema.safeParse({ motionMedia }).success).toBe(false);
  });
});
