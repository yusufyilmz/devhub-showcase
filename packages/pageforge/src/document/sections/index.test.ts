import { describe, expect, it } from "vitest";

import { id, text } from "../../__mocks__/fixtures";
import {
  acceptSectionProposal,
  applySectionCommands,
  confirmInsertion,
  createHistory,
  createSection,
  prepareInsertion,
  readSection,
  recordChange,
  redo,
  reviewSectionProposal,
  type SectionHost,
  serializeSection,
  undo,
} from "./index";

describe("Section builder entry", () => {
  it("creates an empty draft without placeholder copy", () => {
    const section = createSection(id(1));
    expect(readSection(serializeSection(section))).toEqual({
      document: { content: [], kind: "composition", schemaVersion: 2 },
      id: id(1),
    });
  });
  it("uses the same first block for a reviewed new section and a manual one", () => {
    const host: SectionHost = {
      assets: [],
      collections: [],
      commands: ["insert", "set"],
      pages: [],
      target: {
        ownerId: id(12),
        pageId: id(11),
        placementId: id(14),
        revision: 1,
        sectionId: id(13),
        selection: "section",
        siteId: id(10),
      },
    };
    const page = {
      ...host.target,
      page: {
        layout: "flow" as const,
        placements: [],
        schemaVersion: 1 as const,
        title: "Services",
      },
    };
    const history = createHistory<ReturnType<typeof createSection>[]>([]);
    const blank = createSection(host.target.sectionId);
    const proposal = reviewSectionProposal(host, blank, {
      commands: [
        { fields: { name: "Welcome" }, type: "set" },
        { index: 0, node: text(16), parentId: null, type: "insert" },
      ],
      registryVersion: 1,
      requestId: id(15),
      schemaVersion: 2,
      target: host.target,
    });
    expect(history.present).toHaveLength(0);
    const section = acceptSectionProposal(host, blank, proposal);
    expect(section).toEqual(
      applySectionCommands(createSection(host.target.sectionId, "Welcome"), [
        { index: 0, node: text(16), parentId: null, type: "insert" },
      ]),
    );
    const preview = prepareInsertion(page, {
      placementId: host.target.placementId,
      region: "main",
      section,
    });
    expect(history.present).toHaveLength(0);
    const confirmed = confirmInsertion(page, preview);
    const added = recordChange(history, [confirmed.section]);
    expect(undo(added).present).toEqual([]);
    expect(redo(undo(added)).present).toEqual([section]);
    expect(() => confirmInsertion({ ...page, revision: 2 }, preview)).toThrow();
  });
});
