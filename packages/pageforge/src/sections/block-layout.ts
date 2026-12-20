import { type PageForgeSectionNode as Block, pageForgeSectionLimits } from "@internal/types/page";

export type Side = "above" | "below" | "left" | "right";

type Group = Extract<Block, { kind: "group" }>;
export type BlockTarget = { id: string; side: Side };
type Location = { siblings: Block[]; node: Block; parent?: Group; depth: number };

export function locate(
  nodes: Block[],
  id: string,
  parent?: Group,
  depth = 0,
): Location | undefined {
  for (const node of nodes) {
    if (node.id === id) return { depth, node, parent, siblings: nodes };
    if (node.kind === "group") {
      const found = locate(node.children, id, node, depth + 1);
      if (found) return found;
    }
  }
  return undefined;
}

function height(node: Block): number {
  return node.kind === "group" ? 1 + Math.max(0, ...node.children.map(height)) : 0;
}

export function groupNeighbor({ node, siblings, parent, depth }: Location) {
  const next = siblings[siblings.indexOf(node) + 1];
  if (!next || parent?.collection) return;
  return depth + 1 + Math.max(height(node), height(next)) <= pageForgeSectionLimits.depth
    ? next
    : undefined;
}

export const searchCollections = [
  "filtered-index",
  "filtered-grid",
  "search-hero",
  "search-listings",
] as const satisfies readonly Group["collection"][];
export type SearchLayout = (typeof searchCollections)[number];
export function isSearchCollection(collection: Group["collection"]): collection is SearchLayout {
  return searchCollections.some((layout) => layout === collection);
}
export const cardCollections = [
  "bento",
  "walkthrough",
  "quotes",
  "facts",
  "metrics",
  "steps",
  "timeline",
  ...searchCollections,
  "basket",
] as const satisfies readonly Group["collection"][];

export function acceptsKind(group: Group, kind: Block["kind"]) {
  if (group.children.length >= pageForgeSectionLimits.children) return false;
  if (!group.collection) return true;
  return (
    kind === (cardCollections.some((layout) => layout === group.collection) ? "card" : "service")
  );
}

/** Match the finite document depth and collection child rules before offering a move. */
export function canNest(block: Block, group: Group, depth: number) {
  if (depth + 1 + height(block) > pageForgeSectionLimits.depth) return false;
  if (block.kind === "group" && (group.id === block.id || locate(block.children, group.id)))
    return false;
  return acceptsKind(group, block.kind);
}

function inColumns(parent?: Group) {
  return parent && ["row", "grid", "split"].includes(parent.layout);
}

export function availableSides({ siblings, depth, parent }: Location): Side[] {
  if (parent?.collection) return [];
  if (inColumns(parent)) return depth < pageForgeSectionLimits.depth ? ["above", "below"] : [];
  const sides: Side[] = [];
  if (siblings.length < pageForgeSectionLimits.children) sides.push("above", "below");
  if (depth < pageForgeSectionLimits.depth) sides.push("left", "right");
  return sides;
}

export function insertBlock(nodes: Block[], block: Exclude<Block, Group>, target?: BlockTarget) {
  if (!target) {
    nodes.push(block);
    return;
  }
  const found = locate(nodes, target.id);
  if (!found || !availableSides(found).includes(target.side) || found.node.kind === "group") return;
  const { siblings, node, parent } = found;
  const index = siblings.indexOf(node);
  const first = target.side === "above" || target.side === "left";
  const horizontal = target.side === "left" || target.side === "right";
  if (horizontal || inColumns(parent)) {
    siblings.splice(index, 1, {
      children: first ? [block, node] : [node, block],
      id: crypto.randomUUID(),
      kind: "group",
      layout: horizontal ? "grid" : "stack",
    });
  } else siblings.splice(index + Number(!first), 0, block);
}

export function removeBlock(nodes: Block[], id: string) {
  const found = locate(nodes, id);
  if (!found) return;
  const { siblings, node, parent } = found;
  siblings.splice(siblings.indexOf(node), 1);
  if (parent && siblings.length < 2) {
    parent.leftPercent = undefined;
    if (!siblings.length) removeBlock(nodes, parent.id);
    else if (inColumns(parent)) parent.layout = "stack";
  }
}
