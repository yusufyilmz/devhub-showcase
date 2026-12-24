import type {
  PageForgePageDraft,
  PageForgeSectionNode,
  PageForgeSectionTheme as Theme,
} from "@internal/types/page";

import { sectionLocation } from "./group-edits";

export type ContainerParents = { row?: Theme; column?: Theme };
type Source =
  | "site"
  | "page"
  | "row"
  | "column"
  | "placement"
  | "section"
  | "group"
  | "theme preset";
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

// Follow the same outer-to-inner scopes as PageDocument. Keep the sources
// separate from saved choices, including overrides equal to their parent.
export function themeInheritance(
  context: ThemeContext | null,
  local: Theme,
  block: boolean,
  presetValues: (theme: Theme) => Theme,
  parents?: ContainerParents,
) {
  const values: Theme = {};
  const sources: Partial<Record<keyof Theme, Source>> = {};
  function apply(name: Source, theme?: Theme) {
    if (!theme) return;
    const layer = { ...presetValues(theme), ...theme };
    for (const key of Object.keys(layer) as (keyof Theme)[]) {
      const value = layer[key];
      if (value === undefined || (key === "mode" && value === "system")) continue;
      if ((key === "animation" || key === "transition") && values[key] === "none") continue;
      Object.assign(values, { [key]: value });
      sources[key] = name;
    }
  }
  function applySection(page: PageForgePageDraft, section: Section, blockId?: string) {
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
  apply("site", context?.site);
  if (context && (parents || context.section)) apply("page", context.page.document.theme);
  if (parents) {
    apply("row", parents.row);
    apply("column", parents.column);
  } else if (context?.section) {
    applySection(context.page, context.section, context.blockId);
  }
  apply("theme preset", presetValues(local));
  return { sources, values };
}
