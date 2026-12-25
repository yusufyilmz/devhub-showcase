import { z } from "zod";

import { appearanceOptions, themePreferenceAliases } from "@mystudio/ui/theme/appearance";

export const pageForgeDeviceVisibilitySchema = z.strictObject({
  desktop: z.boolean().optional(),
  phone: z.boolean().optional(),
  tablet: z.boolean().optional(),
});
export type PageForgeDevice = keyof z.output<typeof pageForgeDeviceVisibilitySchema>;

// Keep the editor and document reader on the same closed set of values.
// The legacy accent preference is not part of the builder.
type Options = Omit<typeof appearanceOptions, "accent">;
const fields = Object.fromEntries<z.ZodEnum>(
  Object.entries(appearanceOptions)
    .filter(([key]) => key !== "accent")
    // Saved pages may still hold a retired name. Rendering maps it to the current one.
    .map(([key, choices]) => [
      key,
      z.enum([...choices, ...Object.keys(themePreferenceAliases[key] ?? {})]),
    ]),
) as { [K in keyof Options]: z.ZodEnum<{ [V in Options[K][number]]: V }> };
export const pageForgeSectionThemeSchema = z.strictObject(fields).partial();
export type PageForgeSectionTheme = z.output<typeof pageForgeSectionThemeSchema>;

const surface = {
  borderEffect: z.enum(["none", "gradient", "beam", "reflective", "shine"]),
  composition: z.enum([
    "none",
    "editorial",
    "studio-glass",
    "premium-beam",
    "ambient-spotlight",
    "iridescent-accent",
  ]),
  effect: z.enum([
    "none",
    "aurora",
    "mesh",
    "orbs",
    "grid",
    "spotlight",
    "waves",
    "grain",
    "milky-way",
    "platform",
    "login-orbit",
    "eclipse",
    "folded-light",
    "portfolio-halo",
    "home-orbit",
    "orbit",
    "orbit-beam",
    "fold",
    "halo",
  ]),
  lighting: z.enum(["none", "ambient", "directional", "accent", "edge"]),
  material: z.enum([
    "none",
    "glass",
    "frosted",
    "translucent",
    "metallic",
    "iridescent",
    "floating",
  ]),
};
const color = z.enum([
  "primary",
  "secondary",
  "accent",
  "muted",
  "info",
  "success",
  "warning",
  "destructive",
  "foreground",
  "background",
]);
const percent = z.number().min(0).max(100);
const angle = z.number().min(-360).max(360);
const size = z.number().positive().max(512);
const tuning = { color, opacity: z.number().min(0).max(1) };
const extent = z.number().positive().max(100);

// Background artwork keys are distinct from a visitor-visible asset reference.
export const pageForgeSectionBackgroundSchema = z
  .strictObject({
    enabled: z.boolean(),
    ...surface,
    animation: z.enum(["float", "pulse", "glow", "spin", "bounce", "ping", "wiggle"]),
    blur: z.enum(["sm", "md", "lg", "xl", "2xl", "3xl"]),
    customGradient: z.strictObject({
      angle: angle.optional(),
      display: z.boolean().optional(),
      from: color.optional(),
      height: extent.optional(),
      opacity: tuning.opacity.optional(),
      to: color.optional(),
      type: z.enum(["radial", "linear", "layered-radial", "spotlight-preview"]),
      width: extent.optional(),
      x: percent.optional(),
      y: percent.optional(),
    }),
    dots: z.union([
      z.enum(["fine", "wide"]),
      z.strictObject({ ...tuning, radius: size, size }).partial(),
    ]),
    gradient: z.enum([
      "cosmic",
      "primary",
      "secondary",
      "accent",
      "rainbow",
      "sunset",
      "ocean",
      "forest",
      "fire",
      "ice",
      "earth",
      "sky",
      "platform",
    ]),
    grid: z.union([
      z.enum(["regular", "wide"]),
      z.strictObject({ ...tuning, height: size, thickness: size, width: size }).partial(),
    ]),
    image: z.enum(["blobs", "topo", "constellation", "triangles", "circuit", "rings"]),
    lines: z.union([
      z.enum(["regular", "wide"]),
      z.strictObject({ ...tuning, angle, size, thickness: size }).partial(),
    ]),
    mask: z.union([
      z.enum(["fixed-spotlight", "cursor-spotlight"]),
      z.strictObject({ cursor: z.boolean(), radius: percent, x: percent, y: percent }).partial(),
    ]),
    // The animation is bundled artwork. Only the optional still is a site asset.
    motionMedia: z.strictObject({
      assetId: z.uuid().toLowerCase().optional(),
      kind: z.enum(["video", "gif"]),
    }),
    overlay: z.enum(["gradient", "subtle", "medium", "strong", "primary", "accent"]),
    parallax: z.boolean(),
    pattern: z.enum(["noise", "dots", "grid", "diagonal", "stripes", "waves"]),
    radius: z.enum(["none", "sm", "md", "lg", "xl", "2xl", "full"]),
    reveal: z.boolean(),
    shadow: z.enum(["none", "xs", "sm", "md", "lg"]),
    surface: z.enum([
      "default",
      "primary",
      "secondary",
      "accent",
      "card",
      "muted",
      "destructive",
      "success",
      "warning",
      "info",
      "popover",
      "transparent",
    ]),
  })
  .partial()
  .refine(
    (value) => !(value.gradient && value.customGradient),
    "Choose a named or a custom gradient",
  );

// Authored slots stay on the node. A presentation cannot add an unvalidated URL,
// image, callback or second set of content that might bypass release redaction.
const presentation = z.discriminatedUnion("kind", [
  z.strictObject({
    descriptionRole: z.enum(["author", "metadata"]).optional(),
    kind: z.literal("content"),
    layout: z.enum(["stacked", "split", "overlay"]).optional(),
    overlay: z.enum(["none", "light", "medium", "heavy", "gradient"]).optional(),
    size: z.enum(["sm", "md", "lg", "xl"]).optional(),
    tone: z.enum(["semantic", "media"]).optional(),
    treatment: z
      .enum(["default-empty", "default-media", "solid", "gradient", "minimal"])
      .optional(),
  }),
  z.strictObject({ descriptionRole: z.enum(["team"]).optional(), kind: z.literal("project") }),
  z.strictObject({
    defaultOpen: z.boolean().optional(),
    kind: z.literal("reveal"),
    style: z.enum(["quiet", "standard", "rich"]).optional(),
  }),
  z.strictObject({ defaultOpen: z.boolean().optional(), kind: z.literal("text") }),
  z.strictObject({ kind: z.literal("tools") }),
  z.strictObject({ kind: z.literal("hover"), width: z.enum(["default", "wide"]).optional() }),
]);

export const pageForgeSectionCardSchema = z
  .strictObject({
    ...surface,
    accent: z.enum(["off", "top", "right", "bottom", "left"]),
    accentGradient: z.strictObject({ from: color.optional(), to: color.optional() }),
    accentSize: z.number().positive().max(32),
    allowOverflow: z.boolean(),
    appearance: z.enum(["default", "header", "muted", "none", "subtle"]),
    backdrop: z.enum(["none", "accent"]),
    fontStyle: z.enum(["normal", "italic"]),
    fullWidth: z.boolean(),
    hoverEffect: z.enum(["none", "glow", "tilt", "glow-and-tilt"]),
    interaction: z.enum(["lift", "static"]),
    layout: z.enum(["stack", "plain", "custom"]),
    motion: z.enum(["none", "pulse", "entrance", "fade-in", "float"]),
    motionDelay: z.number().int().min(0).max(10000),
    pattern: z.enum(["off", "dots", "grid"]),
    presentation,
    shimmer: z.boolean(),
    showBody: z.boolean(),
    showDescription: z.boolean(),
    spotlight: z.enum(["none", "accent", "primary"]),
    theme: pageForgeSectionThemeSchema.pick({ brand: true, font: true, mode: true }),
    type: z.enum(["default", "elevated", "glass", "gradient", "subtle", "ghost", "outline"]),
  })
  .partial();
