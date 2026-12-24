import type { PageForgeDevice, PageForgeSectionNode } from "@internal/types/page";

type Group = Extract<PageForgeSectionNode, { kind: "group" }>;

/** Traverse a validated body once. The host supplies visuals and interaction bindings. */
export function renderSectionBody<T>(
  nodes: readonly PageForgeSectionNode[],
  render: {
    group: (node: Group, children: T[], visible: readonly PageForgeSectionNode[]) => T;
    block: (node: Exclude<PageForgeSectionNode, Group>, parent?: Group) => T;
    device?: PageForgeDevice;
  },
): T[] {
  function visible(node: PageForgeSectionNode) {
    return node.enabled !== false && (!render.device || node.visibility?.[render.device] !== false);
  }
  function visit(node: PageForgeSectionNode, parent?: Group): T {
    if (node.kind !== "group") return render.block(node, parent);
    // Keep collection labels paired with their rendered children after filtering.
    const children = node.children.filter(visible);
    return render.group(
      node,
      children.map((child) => visit(child, node)),
      children,
    );
  }
  return nodes.filter(visible).map((node) => visit(node));
}
