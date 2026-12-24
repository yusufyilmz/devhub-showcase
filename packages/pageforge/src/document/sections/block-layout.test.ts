import { describe, expect, it } from "vitest";

import type { PageForgeSectionNode } from "@internal/types/page";

import { id, text } from "../../__mocks__/fixtures";
import { canNest, insertBlock, locate, removeBlock } from "./block-layout";

describe("Block layout", () => {
  it("only offers compatible destinations, including empty collections and nested groups", () => {
    const group = {
      children: [text(1)],
      id: id(2),
      kind: "group",
      layout: "stack",
    } satisfies PageForgeSectionNode;
    const card = { id: id(3), kind: "card", title: "Work" } as const;
    const empty = { ...group, children: [], collection: "quotes", id: id(4) } as const;
    expect(canNest(card, { ...empty, children: [] }, 0)).toBe(true);
    expect(canNest(text(5), { ...empty, children: [] }, 0)).toBe(false);
    expect(canNest(group, { ...group, children: [], id: id(6) }, 0)).toBe(true);
    expect(canNest(group, { ...group, children: [], id: id(6) }, 1)).toBe(false);
    expect(canNest(group, group, 0)).toBe(false);
  });

  it("groups a horizontal pair and clears the width after deletion", () => {
    const content: PageForgeSectionNode[] = [];
    insertBlock(content, { body: "First", id: "a", kind: "text" });
    insertBlock(content, { body: "Second", id: "b", kind: "text" }, { id: "a", side: "left" });
    const group = content[0];
    if (group?.kind !== "group") throw new Error("Missing column group");
    expect(group.children.map((node) => node.id)).toEqual(["b", "a"]);
    expect(locate(content, "a")?.depth).toBe(1);
    group.leftPercent = 65;
    removeBlock(content, "b");
    expect(group.layout).toBe("stack");
    expect(group.leftPercent).toBeUndefined();
    removeBlock(content, "a");
    expect(content).toEqual([]);
  });
});
