"use client";

import { useMemo } from "react";

import { useRootAttribute } from "../../../hooks/useRootAttribute";
import { cn } from "../../../styles/cn";
import { cleanThemePreferences, interfaceThemePresets } from "../../variables";
import { themeScopeAttributes } from "./attributes";
import { ThemeScopeContext, useThemeScopeValue } from "./theme-scope-context";
import type { ThemeScopeBrand, ThemeScopeMode, ThemeScopeProps } from "./types";

/**
 * A themed region for previews, pages and sections. It writes to its own element only,
 * so sibling scopes and the document root are unaffected.
 */
export function ThemeScopeProvider({
  isolated,
  mode = isolated ? "light" : undefined,
  theme = isolated ? "platform" : undefined,
  brand,
  appearance,
  className,
  style,
  children,
  ...props
}: ThemeScopeProps) {
  const parent = useThemeScopeValue();
  const rootMode = useRootAttribute("data-mode") as ThemeScopeMode | undefined;
  const rootTheme = useRootAttribute("data-theme") as ThemeScopeProps["theme"];
  const rootBrand = useRootAttribute("data-brand") as ThemeScopeBrand | undefined;
  // Repeat inherited color attributes together for local CSS rules and portals.
  const recolors = Boolean(mode || theme || brand);
  const resolvedMode = mode ?? parent?.mode ?? (recolors ? rootMode : undefined);
  const resolvedTheme = theme ?? parent?.theme ?? (recolors ? rootTheme : undefined);
  const independent = isolated || parent?.isolated;
  const inheritedBrand = parent?.brand ?? (recolors && !independent ? rootBrand : undefined);
  const resolvedBrand = isolated ? brand : (brand ?? inheritedBrand);
  const rootAnimation = useRootAttribute("data-animation");
  const rootTransition = useRootAttribute("data-transition");
  const value = useMemo(() => {
    const defaults = theme ? interfaceThemePresets[theme] : parent?.appearance;
    const preferences = { ...defaults, ...cleanThemePreferences(appearance) };
    // A nested theme cannot opt a visitor back into motion.
    if (parent?.appearance.animation === "none" || rootAnimation === "none")
      preferences.animation = "none";
    if (parent?.appearance.transition === "none" || rootTransition === "none")
      preferences.transition = "none";
    return {
      appearance: preferences,
      brand: resolvedBrand,
      isolated: independent,
      mode: resolvedMode,
      theme: resolvedTheme,
    };
  }, [
    independent,
    resolvedMode,
    resolvedTheme,
    resolvedBrand,
    parent,
    appearance,
    theme,
    rootAnimation,
    rootTransition,
  ]);
  const { style: scopeStyle, ...attributes } = themeScopeAttributes(value);

  return (
    <ThemeScopeContext.Provider value={value}>
      <div
        {...props}
        {...attributes}
        className={cn(
          resolvedMode === "dark" && "dark",
          recolors && "bg-background text-foreground",
          className,
        )}
        style={{ ...scopeStyle, ...style }}
      >
        {children}
      </div>
    </ThemeScopeContext.Provider>
  );
}
