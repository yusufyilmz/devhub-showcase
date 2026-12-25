// How a setting lands on an element. No "use client": server components such as `PageLayout`
// call this while rendering.
import { effectStyleKeys } from "./effects";
import { isAppearanceValue, type SavedAppearance } from "./options";

export function appearanceAttributeName(key: string): `data-${string}` {
  return `data-${key === "container" ? "container-size" : key}`;
}

export function companionAccent(companion: string) {
  return companion === "white" ? "var(--clr-white)" : `var(--clr-${companion}-600)`;
}

/**
 * The selectors and style variables that carry settings on an element. Mode, theme and brand
 * are left out: each writer decides how those replace what the page already has.
 */
export function appearanceAttributes(values: SavedAppearance) {
  const attributes: Record<`data-${string}`, string> = {};
  const style: Record<`--${string}`, string> = {};
  for (const [key, value] of Object.entries(values)) {
    if (!value || key === "mode" || key === "theme" || key === "brand") continue;
    attributes[appearanceAttributeName(key)] = value;
  }
  // Browsers without typed attr() read these variables instead of the attributes.
  for (const key of effectStyleKeys) {
    const value = values[key];
    if (value) style[`--${key}`] = value;
  }
  if (isAppearanceValue("companion", values.companion)) {
    style["--companion-accent"] = companionAccent(values.companion);
  }
  const scale = Number(values.scale);
  if (Number.isFinite(scale)) style["--scale-factor"] = String(scale / 100);
  return { attributes, style };
}
