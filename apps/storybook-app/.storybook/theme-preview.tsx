import { type ReactNode, useLayoutEffect } from "react";

import { StudioRequestProvider } from "@shared/runtime/studio";
import { NotificationProvider } from "@shared/ui_old/providers";
import { SPACING_STYLES } from "@shared/ui_old/theme";

type ThemeGlobals = Record<string, unknown>;

function themeAttributes(globals: ThemeGlobals) {
  const requestedSpacing = globals.spacing;
  const spacing =
    SPACING_STYLES.find((preset) => preset === requestedSpacing) ??
    (["cozy", "extra", "relaxed", "wide"].includes(String(requestedSpacing))
      ? "spacious"
      : "comfortable");
  return {
    "data-brand": String(globals.brand ?? "platform"),
    "data-motion": globals.motion === "reduced" ? "reduced" : "system",
    "data-radius": String(globals.radius ?? "base"),
    "data-spacing": spacing,
    "data-theme": globals.mode === "dark" ? "dark" : "light",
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
  const attributes = themeAttributes(globals);
  const {
    "data-brand": brand,
    "data-motion": motion,
    "data-radius": radius,
    "data-spacing": spacing,
    "data-theme": mode,
  } = attributes;
  useLayoutEffect(() => {
    if (!themeDocument) return;
    const root = document.documentElement;
    const rootAttributes = {
      "data-brand": brand,
      "data-motion": motion,
      "data-radius": radius,
      "data-spacing": spacing,
      "data-theme": mode,
      ...(motion === "reduced" ? { "data-animation": "none", "data-transition": "none" } : {}),
    };
    const previous = Object.fromEntries(
      Object.keys(rootAttributes).map((key) => [key, root.getAttribute(key)]),
    );
    const dark = root.classList.contains("dark");
    for (const [key, value] of Object.entries(rootAttributes)) root.setAttribute(key, value);
    root.classList.toggle("dark", mode === "dark");
    return () => {
      for (const [key, value] of Object.entries(previous)) {
        if (value === null) root.removeAttribute(key);
        else root.setAttribute(key, value);
      }
      root.classList.toggle("dark", dark);
    };
  }, [brand, mode, motion, radius, spacing, themeDocument]);
  return (
    <div
      className={
        fullBleed
          ? "min-h-screen bg-background text-foreground"
          : "min-h-screen bg-background p-lg text-foreground"
      }
      {...attributes}
    >
      <NotificationProvider>
        <StudioRequestProvider request={async () => Response.json({ ok: true })}>
          {children}
        </StudioRequestProvider>
      </NotificationProvider>
    </div>
  );
}
