import type {
  PageForgePageDraft,
  PageForgeSectionNode,
  PageForgeSectionTheme as Theme,
} from "@internal/types/page";

type Section = PageForgePageDraft["sections"][number];
export type ThemeContext = {
  site: Theme;
  page: PageForgePageDraft;
  section?: Section;
  blockId?: string;
};

function groupPath(nodes: PageForgeSectionNode[], id: string): (Theme | undefined)[] | undefined {
  for (const node of nodes) {
    if (node.id === id) return [];
    if (node.kind !== "group") continue;
    const parents = groupPath(node.children, id);
    if (parents) return [node.theme, ...parents];
  }
  return undefined;
}

function sectionLocation(page: PageForgePageDraft, sectionId: string) {
  for (const group of page.document.groups) {
    for (const slot of group.slots) {
      const placement = slot.placements.find((item) => item.sectionId === sectionId);
      if (placement) return { group, placement, slot };
    }
  }
  return undefined;
}

// Follow the same outer-to-inner scopes as PageDocument. Keep the sources
// separate from saved choices, including overrides equal to their parent.
export function themeInheritance(
  { site, page, section, blockId }: ThemeContext,
  local: Theme,
  block: boolean,
  presetValues: (theme: Theme) => Theme,
) {
  const values: Theme = {};
  const sources: Partial<Record<keyof Theme, string>> = {};
  function apply(name: string, theme?: Theme) {
    if (!theme) return;
    const layer = { ...presetValues(theme), ...theme };
    for (const key of Object.keys(layer) as (keyof Theme)[]) {
      const value = layer[key];
      if (value === undefined || (key === "mode" && value === "system")) continue;
      Object.assign(values, { [key]: value });
      sources[key] = name;
    }
  }
  apply("site", site);
  if (section) {
    apply("page", page.document.theme);
    const location = sectionLocation(page, section.id);
    if (location) {
      apply("row", location.group.theme);
      apply("column", location.slot.theme);
      if (section.document.kind === "composition")
        apply("placement", location.placement.presentation.theme);
    }
    if (block && section.document.kind === "composition") {
      apply("section", section.document.theme);
      if (blockId)
        for (const parent of groupPath(section.document.content, blockId) ?? [])
          apply("group", parent);
    }
  }
  apply("theme preset", presetValues(local));
  return { sources, values };
}
