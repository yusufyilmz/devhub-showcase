import { applySectionCommands, type SectionCommand } from "@internal/pageforge/sections";
import { getPortfolioThemeAppearance } from "@internal/types";
import { type PageForgeSectionDraft, pageForgeSectionThemeSchema } from "@internal/types/page";
import { type AppearanceValues, interfaceThemePresets } from "@mydevstudio/ui/theme/appearance";

export function readAppearance(
  section: PageForgeSectionDraft,
  extra?: AppearanceValues,
): AppearanceValues {
  return { ...section.document.theme, ...extra };
}

// Keep unsupported choices in the study history alongside the draft. Only the section
// schema's own fields may enter commands, copy operations or serialized documents.
export function setSectionAppearance(section: PageForgeSectionDraft, values: AppearanceValues) {
  const appearance = { ...values };
  const local = pageForgeSectionThemeSchema.parse(
    Object.fromEntries(
      Object.entries(pageForgeSectionThemeSchema.shape).flatMap(([key, schema]) => {
        const value = values[key as keyof AppearanceValues];
        if (value === undefined || !schema.safeParse(value).success) return [];
        Reflect.deleteProperty(appearance, key);
        return [[key, value]];
      }),
    ),
  );
  const commands: SectionCommand[] = [];
  if (section.document.theme) commands.push({ field: "theme", type: "reset" });
  if (Object.keys(local).length) commands.push({ fields: { theme: local }, type: "set" });
  return {
    appearance: Object.keys(appearance).length ? appearance : undefined,
    section: commands.length ? applySectionCommands(section, commands) : section,
  };
}

export function previewTheme(values: AppearanceValues = {}) {
  const { mode, brand, theme, ...options } = values;
  const portfolio = options["portfolio-theme"];
  const appearance = { ...(portfolio && getPortfolioThemeAppearance(portfolio)), ...options };
  return { appearance, brand, mode: mode === "system" ? undefined : mode, theme };
}

export type Space = "tight" | "normal" | "roomy";
export const spacingOptions = {
  normal: "comfortable",
  roomy: "spacious",
  tight: "compact",
} as const;

export function spaceFor(values: AppearanceValues, fallback: Space = "normal"): Space {
  const spacing =
    previewTheme(values).appearance.spacing ??
    (values.theme && interfaceThemePresets[values.theme].spacing);
  if (!spacing) return fallback;
  if (spacing === "compact") return "tight";
  if (spacing === "spacious") return "roomy";
  return "normal";
}
