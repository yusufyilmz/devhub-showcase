import {
  Blend,
  Columns2,
  LayoutGrid,
  Move,
  Palette,
  Sparkles,
  SwatchBook,
  Type,
} from "lucide-react";

import type {
  AppearanceText,
  HiddenSetting,
} from "../../providers/labels/appearance-config-context";
import { type AppearanceTile, appearanceSections, effectGroups } from "../../variables";

const categories = [
  ["Theme", LayoutGrid],
  ["Color", Palette],
  ["Font", Type],
  ["Size", Move],
  ["Surface", Blend],
  ["Motion", SwatchBook],
  ["Effects", Sparkles],
] as const;

export type Category = (typeof categories)[number][0];
/** A host can add a Layout tab for its own controls. */
export type CategoryTab = Category | "Layout";

export { categories };

/** Color settings that move to the Theme tab. */
const themeFields = ["theme", "gradient"];

/** The page builder orders some tabs differently. */
const builderFields: Partial<Record<Category, readonly AppearanceTile[]>> = {
  Color: ["brand", "icon-color", "companion"],
  Font: ["font", "font-size", "weight", "line-height", "tracking", "scale"],
  Size: ["spacing", "radius", "container"],
  Theme: ["portfolio-theme", "theme", "gradient"],
};

export function categoryName(label: CategoryTab, builder: boolean, text: AppearanceText) {
  return text.name(builder && label === "Size" ? "Spacing" : label);
}

export function fieldLabel(key: AppearanceTile | "mode", builder: boolean, text: AppearanceText) {
  if (key === "mode") return text.colorMode;
  return builder && key === "portfolio-theme" ? text.portfolioThemes : text.name(key);
}

function allCategoryFields(
  label: Category,
  builder: boolean,
  standalone: boolean,
): readonly AppearanceTile[] {
  const fields = builder && builderFields[label];
  if (fields) return fields;
  const source = appearanceSections.find(
    (section) => section.label === (label === "Theme" ? "Color" : label),
  );
  if (!source) return [];
  return standalone
    ? source.keys
    : source.keys.filter((key) => themeFields.includes(key) === (label === "Theme"));
}

/** The settings of one tab. A `standalone` section keeps its theme settings. */
export function categoryFields(
  label: Category,
  builder: boolean,
  standalone: boolean,
  hidden: readonly HiddenSetting[],
): readonly AppearanceTile[] {
  return allCategoryFields(label, builder, standalone).filter((key) => !hidden.includes(key));
}

function hasVisibleSettings(label: Category, builder: boolean, hidden: readonly HiddenSetting[]) {
  if (label === "Theme" && !hidden.includes("mode")) return true;
  if (label === "Effects")
    return effectGroups.some(([, keys]) => keys.some((k) => !hidden.includes(k)));
  return categoryFields(label, builder, false, hidden).length > 0;
}

/** The tabs with something to show, and the selected one. */
export function appearanceTabs({
  selected,
  builder,
  hidden,
  includeEffects,
  includeLayout,
}: {
  selected: CategoryTab;
  builder: boolean;
  hidden: readonly HiddenSetting[];
  includeEffects: boolean;
  includeLayout: boolean;
}) {
  const available = categories.filter(
    ([label]) =>
      (label !== "Effects" || includeEffects) && hasVisibleSettings(label, builder, hidden),
  );
  const tabs = includeLayout ? [...available, ["Layout", Columns2] as const] : available;
  const current = tabs.some(([label]) => label === selected) ? selected : "Theme";
  return { current, tabs };
}
