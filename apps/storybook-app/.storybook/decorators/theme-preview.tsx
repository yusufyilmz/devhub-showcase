import { type ReactNode, useLayoutEffect, useMemo } from "react";

import { appearanceOptions } from "@shared/config/theme";
import { StudioRequestProvider } from "@shared/runtime/studio";
import { LucideProvider } from "@shared/ui/icons";

import { iconSizes, iconStrokes } from "../settings";

type ThemeGlobals = Record<string, unknown>;

function themeAttributes(globals: ThemeGlobals) {
  const requestedSpacing = globals.spacing;
  const spacing =
    appearanceOptions.spacing.find((preset) => preset === requestedSpacing) ??
    (["cozy", "extra", "relaxed", "wide"].includes(String(requestedSpacing))
      ? "spacious"
      : "comfortable");
  return {
    "data-brand": appearanceOptions.brand.find((choice) => choice === globals.brand),
    "data-icon-color":
      appearanceOptions["icon-color"].find((choice) => choice === globals.iconColor) ?? "inherit",
    "data-mode": globals.mode === "dark" ? "dark" : "light",
    "data-motion": globals.motion === "reduced" ? "reduced" : "system",
    "data-radius": String(globals.radius ?? "base"),
    "data-shadow": appearanceOptions.shadow.find((choice) => choice === globals.shadow) ?? "soft",
    "data-spacing": spacing,
    "data-theme": appearanceOptions.theme.find((choice) => choice === globals.theme) ?? "platform",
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
  const attributes = useMemo(() => themeAttributes(globals), [globals]);
  const { "data-mode": mode, "data-motion": motion } = attributes;
  useLayoutEffect(() => {
    if (!themeDocument) return;
    const root = document.documentElement;
    const rootAttributes = {
      ...attributes,
      ...(motion === "reduced" ? { "data-animation": "none", "data-transition": "none" } : {}),
    };
    const previous = Object.fromEntries(
      Object.keys(rootAttributes).map((key) => [key, root.getAttribute(key)]),
    );
    const dark = root.classList.contains("dark");
    for (const [key, value] of Object.entries(rootAttributes)) {
      if (value === undefined) root.removeAttribute(key);
      else root.setAttribute(key, value);
    }
    root.classList.toggle("dark", mode === "dark");
    return () => {
      for (const [key, value] of Object.entries(previous)) {
        if (value === null) root.removeAttribute(key);
        else root.setAttribute(key, value);
      }
      root.classList.toggle("dark", dark);
    };
  }, [attributes, mode, motion, themeDocument]);
  return (
    <div
      className={
        fullBleed
          ? "min-h-screen bg-background text-foreground"
          : "min-h-screen bg-background p-lg text-foreground"
      }
      {...attributes}
    >
      <StudioRequestProvider request={async () => Response.json({ ok: true })}>
        <LucideProvider
          nonScalingStroke={globals.iconScaling === "fixed"}
          size={iconSizes.find((size) => `${size}px` === globals.iconSize) ?? 24}
          strokeWidth={
            iconStrokes.find((stroke) => stroke.value === globals.iconStroke)?.width ?? 2
          }
        >
          {children}
        </LucideProvider>
      </StudioRequestProvider>
    </div>
  );
}
