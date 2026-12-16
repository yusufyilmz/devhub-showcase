import type { PageForgeDevice, PageForgeSectionNode } from "@shared/types/page";

type Group = Extract<PageForgeSectionNode, { kind: "group" }>;

/** Traverse a validated body once. The host supplies visuals and interaction bindings. */
export function renderSectionBody<T>(
  nodes: readonly PageForgeSectionNode[],
  render: {
    group: (node: Group, children: T[]) => T;
    block: (node: Exclude<PageForgeSectionNode, Group>) => T;
    device?: PageForgeDevice;
  },
): T[] {
  const result: T[] = [];
  for (const node of nodes) {
    if (node.enabled === false || (render.device && node.visibility?.[render.device] === false))
      continue;
    result.push(
      node.kind === "group"
        ? render.group(node, renderSectionBody(node.children, render))
        : render.block(node),
    );
  }
  return result;
}
