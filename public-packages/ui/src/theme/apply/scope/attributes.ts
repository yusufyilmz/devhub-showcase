// No "use client": server components such as `PageLayout` call this while rendering.
import type { CSSProperties } from "react";

import { appearanceAttributes } from "../../variables";
import type { ThemeScopeValue } from "./types";

export function themeScopeAttributes({ mode, theme, brand, appearance }: ThemeScopeValue) {
  const { attributes, style } = appearanceAttributes(appearance);
  return {
    ...(mode && { "data-mode": mode }),
    ...(theme && { "data-theme": theme }),
    ...(brand && { "data-brand": brand }),
    ...attributes,
    ...(Object.keys(style).length && { style: style as CSSProperties }),
  };
}
