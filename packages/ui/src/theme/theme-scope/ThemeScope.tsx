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
  brand,
  appearance,
  className,
  style,
  children,
  ...props
}: ThemeScopeProps) {
  const parent = useContext(ThemeScopeContext);
  const rootMode = useRootAttribute("data-theme") as ThemeScopeMode | undefined;
  const rootBrand = useRootAttribute("data-brand") as ThemeScopeBrand | undefined;
  // Palettes need mode and brand on the same element, so one override carries the other.
  const recolors = Boolean(mode || brand);
  const resolvedMode = mode ?? parent?.mode ?? (recolors ? rootMode : undefined);
  const resolvedBrand = brand ?? parent?.brand ?? (recolors ? rootBrand : undefined);
  const value = useMemo(
    () => ({
      appearance: { ...parent?.appearance, ...cleanThemePreferences(appearance) },
      brand: resolvedBrand,
      mode: resolvedMode,
    }),
    [resolvedMode, resolvedBrand, parent, appearance],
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
