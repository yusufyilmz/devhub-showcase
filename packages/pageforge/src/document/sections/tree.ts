import type { PageForgeSectionDraft, PageForgeSectionNode } from "@internal/types/page";

type Node = PageForgeSectionNode;
type Location = { siblings: Node[]; index: number; node: Node };

function search(siblings: Node[], id: string): Location | undefined {
  for (const [index, node] of siblings.entries()) {
    if (node.id === id) return { index, node, siblings };
    if (node.kind === "group") {
      const match = search(node.children, id);
      if (match) return match;
    }
  }
  return undefined;
}

export function findNode(section: PageForgeSectionDraft, id: string) {
  const result = search(section.document.content, id);
  if (!result) throw new RangeError("Missing content node");
  return result;
}

export function childrenOf(section: PageForgeSectionDraft, parentId: string | null): Node[] {
  if (parentId === null) return section.document.content;
  const { node } = findNode(section, parentId);
  if (node.kind !== "group") throw new RangeError("Only groups can contain blocks");
  return node.children;
}

export function insertAt<T>(siblings: T[], index: number, item: T) {
  if (!Number.isInteger(index) || index < 0 || index > siblings.length)
    throw new RangeError("Invalid insertion position");
  siblings.splice(index, 0, item);
}

export function groupSiblings(
  section: PageForgeSectionDraft,
  ids: string[],
  group: Extract<Node, { kind: "group" }>,
) {
  const [first] = ids;
  if (!first || new Set(ids).size !== ids.length) throw new RangeError("Choose distinct siblings");
  const { siblings } = findNode(section, first);
  const selected = siblings.filter((node) => ids.includes(node.id));
  const start = siblings.findIndex((node) => ids.includes(node.id));
  if (selected.length !== ids.length || selected.some((node, i) => siblings[start + i] !== node))
    throw new RangeError("Choose adjacent siblings");
  const children: Node[] = group.children;
  children.push(...selected);
  siblings.splice(start, selected.length, group);
}
