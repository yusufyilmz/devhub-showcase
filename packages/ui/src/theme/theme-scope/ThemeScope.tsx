"use client";

import { useContext, useMemo } from "react";

import { cn } from "cn";

import { cleanThemePreferences } from "@shared/runtime/storage";

import { useRootAttribute } from "../../hooks/useRootAttribute";
import { ThemeScopeContext, themeScopeAttributes } from "./context";
import type { ThemeScopeBrand, ThemeScopeMode, ThemeScopeProps } from "./types";

/**
 * A themed region for previews, pages and sections. It writes to its own element only,
 * so sibling scopes and the document root are unaffected.
 */
export function ThemeScope({
  mode,
  theme,
  brand,
  appearance,
  className,
  style,
  children,
  ...props
}: ThemeScopeProps) {
  const parent = useContext(ThemeScopeContext);
  const rootMode = useRootAttribute("data-mode") as ThemeScopeMode | undefined;
  const rootTheme = useRootAttribute("data-theme") as ThemeScopeProps["theme"];
  const rootBrand = useRootAttribute("data-brand") as ThemeScopeBrand | undefined;
  // Repeat inherited color attributes together for local CSS rules and portals.
  const recolors = Boolean(mode || theme || brand);
  const resolvedMode = mode ?? parent?.mode ?? (recolors ? rootMode : undefined);
  const resolvedTheme = theme ?? parent?.theme ?? (recolors ? rootTheme : undefined);
  const resolvedBrand = brand ?? parent?.brand ?? (recolors ? rootBrand : undefined);
  const value = useMemo(
    () => ({
      appearance: { ...parent?.appearance, ...cleanThemePreferences(appearance) },
      brand: resolvedBrand,
      mode: resolvedMode,
      theme: resolvedTheme,
    }),
    [resolvedMode, resolvedTheme, resolvedBrand, parent, appearance],
  );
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
