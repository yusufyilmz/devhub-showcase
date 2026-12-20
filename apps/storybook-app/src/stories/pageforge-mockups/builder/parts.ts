import type { DraftHistory, SectionCommand } from "@internal/pageforge/sections";
import type { PageForgeSectionNode } from "@internal/types/page";

import type { Sheet } from "./fixtures";

export type TextGesture = DraftHistory<Sheet>["gesture"];
export type Edit = (command: SectionCommand | SectionCommand[], gesture?: TextGesture) => void;
export type CardNode = Extract<PageForgeSectionNode, { kind: "service" | "card" }>;
export type Part = {
  node: PageForgeSectionNode;
  parentId: string | null;
  index: number;
  siblings: number;
};

export function parts(nodes: PageForgeSectionNode[], parentId: string | null = null): Part[] {
  return nodes.flatMap((node, index) => {
    const part = { index, node, parentId, siblings: nodes.length };
    return node.kind === "group" ? [part, ...parts(node.children, node.id)] : [part];
  });
}
export function partTitle(node: PageForgeSectionNode) {
  switch (node.kind) {
    case "service":
      return node.item.title;
    case "card":
      return node.title;
    case "text":
      return node.heading ?? "Text";
    case "group":
      return "Layout group";
    case "media":
      return "Photo";
    case "links":
      return "Links";
    case "faq":
      return "FAQ";
    case "gallery":
      return "Gallery";
    default:
      return node.kind;
  }
}
export function partLabel(node: PageForgeSectionNode) {
  const title = partTitle(node);
  return node.kind === "card" || node.kind === "service" ? `card ${title}` : `block ${title}`;
}
