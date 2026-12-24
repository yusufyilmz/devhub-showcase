import { describe, expect, it } from "vitest";

import { applySectionCommands } from "../../document/sections/commands";
import { readSection, serializeSection } from "../../document/sections/documents";
import { copySection, sectionReferences } from "../../document/sections/identity";
import { createSectionCatalog } from "./catalog";

describe("Public examples", () => {
  it("keeps delivery, account and transaction state out of reusable content", () => {
    const catalog = createSectionCatalog([]);
    for (const key of [
      "cart-and-checkout",
      "job-tracker",
      "order-summary",
      "event-detail",
      "reviews",
      "contact-form",
      "downloads",
      "newsletter",
      "referrals",
      "social-feed",
    ]) {
      const section = catalog.find((entry) =>
        entry.draft?.document.preset?.key.startsWith(key),
      )?.draft;
      if (!section) throw new Error(`Missing ${key}`);
      expect(section.document.header?.description).toMatch(/sample|example/i);
      expect(sectionReferences(section)).toMatchObject({
        assetId: [],
        collectionId: [],
        pageId: [],
      });
      expect(serializeSection(section)).not.toMatch(
        /"(destination|binding|email|address|token|payment|userId|checkoutId)":/,
      );
    }
  });
  it("preserves time zone and authored facts when copied, moved, saved and read", () => {
    const section = createSectionCatalog([]).find((entry) => entry.kind === "Event detail")?.draft;
    if (!section) throw new Error("Missing session");
    const clone = copySection(section, () => crypto.randomUUID());
    const group = clone.document.content[0];
    if (group?.kind !== "group" || !group.children[0]) throw new Error("Expected event facts");
    const first = group.children[0];
    const moved = applySectionCommands(clone, [
      { id: first.id, index: 1, parentId: group.id, type: "move" },
    ]);
    const saved = readSection(serializeSection(moved));
    expect(saved.document.content[0]).toMatchObject({
      children: [expect.anything(), first, ...group.children.slice(2)],
    });
    expect(serializeSection(saved)).toContain("Europe/Madrid");
    expect(sectionReferences(saved).id).not.toContain(section.id);
  });
});
