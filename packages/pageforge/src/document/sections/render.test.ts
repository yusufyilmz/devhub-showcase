import { describe, expect, it } from "vitest";

import { services } from "../../__mocks__/fixtures";
import { renderSectionBody } from "./render";

describe("Section body renderer", () => {
  it("checks each level for the chosen device without mutating the draft", () => {
    const node = services().document.content[0];
    if (node?.kind !== "group" || !node.children[0]) throw new Error("Missing service");
    node.children[0].visibility = { phone: false };
    node.visibility = { tablet: false };
    const render = (device: "phone" | "tablet" | "desktop") =>
      renderSectionBody<number>([node], {
        block: () => 1,
        device,
        group: (_, children) => children.length,
      });
    expect(render("phone")).toEqual([node.children.length - 1]);
    expect(render("tablet")).toEqual([]);
    expect(render("desktop")).toEqual([node.children.length]);
  });
  it("keeps authored order and skips disabled subtrees without changing the source", () => {
    const section = services();
    const node = section.document.content[0];
    if (node?.kind !== "group") throw new Error("Missing services group");
    const render = () =>
      renderSectionBody(section.document.content, {
        block: (child) => child.id,
        group: (_, children) => children.join("|"),
      });
    expect(render()).toEqual([node.children.map((child) => child.id).join("|")]);
    const [first, second] = node.children;
    if (!first || !second) throw new Error("Missing service items");
    first.enabled = false;
    expect(render()).toEqual([second.id]);
    node.enabled = false;
    expect(render()).toEqual([]);
    expect(node.children).toHaveLength(2);
  });
});
