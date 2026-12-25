import { type ReactNode, useLayoutEffect, useMemo } from "react";

import { LucideProvider } from "@mystudio/ui/icons";
import {
  appearanceAttributes,
  appearanceOptions,
  interfaceThemePresets,
} from "@mystudio/ui/theme/appearance";

import { iconSizes, iconStrokes } from "../settings";

type ThemeGlobals = Record<string, unknown>;

function themeAttributes(globals: ThemeGlobals) {
  const theme = appearanceOptions.theme.find((choice) => choice === globals.theme) ?? "platform";
  const preset = interfaceThemePresets[theme];
  const requestedSpacing = globals.spacing;
  const spacing =
    appearanceOptions.spacing.find((preset) => preset === requestedSpacing) ??
    (["cozy", "extra", "relaxed", "wide"].includes(String(requestedSpacing))
      ? "spacious"
      : preset.spacing);
  const reduced = globals.motion === "reduced";
  const { attributes, style } = appearanceAttributes({
    ...preset,
    animation: reduced ? "none" : preset.animation,
    "icon-color":
      appearanceOptions["icon-color"].find((choice) => choice === globals.iconColor) ??
      preset["icon-color"],
    radius: appearanceOptions.radius.find((choice) => choice === globals.radius) ?? preset.radius,
    shadow: appearanceOptions.shadow.find((choice) => choice === globals.shadow) ?? preset.shadow,
    spacing,
    transition: reduced ? "none" : preset.transition,
  });
  const mode = globals.mode === "dark" ? "dark" : "light";
  return {
    attributes: {
      ...attributes,
      "data-brand": appearanceOptions.brand.find((choice) => choice === globals.brand),
      "data-mode": mode,
      "data-motion": reduced ? "reduced" : "system",
      "data-theme": theme,
    },
    mode,
    style,
  };
}

/** Root attributes also theme Radix portals mounted outside the story canvas. */
export function ThemePreview({
  globals,
  children,
  fullBleed = false,
  themeDocument = true,
}: {
  globals: ThemeGlobals;
  children: ReactNode;
  fullBleed?: boolean;
  themeDocument?: boolean;
}) {
  const { attributes, mode, style } = useMemo(() => themeAttributes(globals), [globals]);
  useLayoutEffect(() => {
    if (!themeDocument) return;
    const root = document.documentElement;
    const previousStyle = Object.keys(style).map(
      (key) => [key, root.style.getPropertyValue(key)] as const,
    );
    for (const [key, value] of Object.entries(style)) root.style.setProperty(key, value);
    const previous = Object.fromEntries(
      Object.keys(attributes).map((key) => [key, root.getAttribute(key)]),
    );
    const dark = root.classList.contains("dark");
    for (const [key, value] of Object.entries(attributes)) {
      if (value === undefined) root.removeAttribute(key);
      else root.setAttribute(key, value);
    }
    root.classList.toggle("dark", mode === "dark");
    return () => {
      for (const [key, value] of previousStyle) root.style.setProperty(key, value);
      for (const [key, value] of Object.entries(previous)) {
        if (value === null) root.removeAttribute(key);
        else root.setAttribute(key, value);
      }
      root.classList.toggle("dark", dark);
    };
  }, [attributes, mode, style, themeDocument]);
  return (
    <div
      className={
        fullBleed
          ? "min-h-screen bg-background text-foreground"
          : "min-h-screen bg-background p-lg text-foreground"
      }
      {...attributes}
      style={style as React.CSSProperties}
    >
      <LucideProvider
        nonScalingStroke={globals.iconScaling === "fixed"}
        size={iconSizes.find((size) => `${size}px` === globals.iconSize) ?? 24}
        strokeWidth={iconStrokes.find((stroke) => stroke.value === globals.iconStroke)?.width ?? 2}
      >
        {children}
      </LucideProvider>
    </div>
  );
}
