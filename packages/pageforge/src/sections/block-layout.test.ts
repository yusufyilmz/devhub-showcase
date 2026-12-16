import { describe, expect, it } from "vitest";

import type { PageForgeSectionNode } from "@shared/types/page";

import { insertBlock, locate, removeBlock } from "./block-layout";

describe("Block layout", () => {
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
