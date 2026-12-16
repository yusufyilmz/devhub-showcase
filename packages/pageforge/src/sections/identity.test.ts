import { describe, expect, it } from "vitest";

import { id, services } from "../__mocks__/fixtures";
import { applySectionCommands } from "./commands";
import { copySection, sectionReferences } from "./identity";

describe("Section copies", () => {
  it("remaps nested actions and internal links while retaining asset and page references", () => {
    const draft = applySectionCommands(services(), [
      {
        fields: {
          cover: { alt: "Art", assetId: id(60), enabled: false },
          footer: {
            actions: [
              {
                destination: { pageId: id(50), type: "page" },
                id: id(6),
                kind: "button",
                label: "Page",
              },
            ],
          },
        },
        type: "set",
      },
      {
        index: 2,
        node: {
          id: id(5),
          items: [{ destination: { nodeId: id(3), type: "node" }, id: id(7), label: "First" }],
          kind: "links",
        },
        parentId: id(2),
        type: "insert",
      },
    ]);
    let i = 10;
    const copy = copySection(draft, () => id(i++));
    const refs = sectionReferences(copy);
    expect(refs.assetId).toEqual([id(60)]);
    expect(refs.pageId).toEqual([id(50)]);
    expect(refs.id).toHaveLength(7);
    expect(refs.id.every((value) => !sectionReferences(draft).id.includes(value))).toBe(true);
    const group = copy.document.content[0];
    expect(refs.nodeId).toEqual([group?.kind === "group" && group.children[0]?.id]);
    expect(() => copySection(draft, () => id(1))).toThrow();
    expect(() => applySectionCommands(draft, [{ id: id(3), type: "remove" }])).toThrow();
  });
});
