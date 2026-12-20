import type { PageForgePageDraft, PageForgeSectionNode } from "@internal/types/page";

// Use the visual reading order for both a saved page and a gallery of standalone sections.
export function sectionLandmarks(sections: PageForgePageDraft["sections"]) {
  const numbers = new Map<string, number>();
  const counts = new Map<string, number>();
  function visit(key: string, id: string) {
    const occurrence = (counts.get(key) ?? 0) + 1;
    counts.set(key, occurrence);
    if (occurrence > 1) numbers.set(id, occurrence);
  }
  function block(node: PageForgeSectionNode) {
    if (node.enabled === false) return;
    if (node.kind === "group") node.children.forEach(block);
    else if (node.kind === "gallery" || node.kind === "faq") visit(node.kind, node.id);
  }
  for (const { document, id } of sections) {
    if (document.kind !== "composition") continue;
    const title = document.header?.title;
    if (title && document.header?.enabled !== false) visit(`title:${title}`, id);
    document.content.forEach(block);
  }
  return numbers;
}
