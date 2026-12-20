import { type ReactNode, useLayoutEffect, useMemo } from "react";

import { StudioRequestProvider } from "@internal/runtime/studio";
import { LucideProvider } from "@mydevstudio/ui/icons";
import { appearanceOptions, interfaceThemePresets } from "@mydevstudio/ui/theme/appearance";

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
  return {
    ...Object.fromEntries(
      Object.entries(preset).map(([key, value]) => [
        `data-${key === "container" ? "container-size" : key}`,
        value,
      ]),
    ),
    "data-animation": reduced ? "none" : preset.animation,
    "data-brand": appearanceOptions.brand.find((choice) => choice === globals.brand),
    "data-companion": preset.companion,
    "data-icon-color":
      appearanceOptions["icon-color"].find((choice) => choice === globals.iconColor) ??
      preset["icon-color"],
    "data-mode": globals.mode === "dark" ? "dark" : "light",
    "data-motion": reduced ? "reduced" : "system",
    "data-radius":
      appearanceOptions.radius.find((choice) => choice === globals.radius) ?? preset.radius,
    "data-shadow":
      appearanceOptions.shadow.find((choice) => choice === globals.shadow) ?? preset.shadow,
    "data-spacing": spacing,
    "data-theme": theme,
    "data-transition": reduced ? "none" : preset.transition,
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
  const { "data-mode": mode, "data-companion": companion } = attributes;
  const accent = companion === "white" ? "var(--clr-white)" : `var(--clr-${companion}-600)`;
  useLayoutEffect(() => {
    if (!themeDocument) return;
    const root = document.documentElement;
    const previousAccent = root.style.getPropertyValue("--companion-accent");
    root.style.setProperty("--companion-accent", accent);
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
      root.style.setProperty("--companion-accent", previousAccent);
      for (const [key, value] of Object.entries(previous)) {
        if (value === null) root.removeAttribute(key);
        else root.setAttribute(key, value);
      }
      root.classList.toggle("dark", dark);
    };
  }, [attributes, mode, accent, themeDocument]);
  return (
    <div
      className={
        fullBleed
          ? "min-h-screen bg-background text-foreground"
          : "min-h-screen bg-background p-lg text-foreground"
      }
      {...attributes}
      style={{ "--companion-accent": accent } as React.CSSProperties}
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
