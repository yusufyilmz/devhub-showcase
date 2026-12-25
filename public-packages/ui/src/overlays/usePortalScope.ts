"use client";

import { useThemeScope } from "../theme/providers/theme-scope/theme-scope-context";

/**
 * Splits the theme scope for portal content. The scope's `dark` class is returned separately so
 * it merges with the component's own classes instead of replacing them.
 */
export function usePortalScope() {
  const { className, ...attributes } = useThemeScope() as Record<string, unknown> & {
    className?: string;
  };
  return { attributes, className };
}
