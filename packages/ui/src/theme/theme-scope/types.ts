import type { ComponentPropsWithoutRef } from "react";

import type { AppearanceValue, EffectPreference } from "@shared/config/theme";
import type { ThemePreferences } from "@shared/runtime/storage";

export type ThemeScopeMode = "light" | "dark";
export type ThemeScopeBrand = AppearanceValue<"brand">;

/** Saved appearance preferences that CSS can apply to any element. */
export type ThemeScopeAppearance = Pick<
  ThemePreferences,
  | EffectPreference
  | "animation"
  | "blur"
  | "border"
  | "companion"
  | "container"
  | "ease"
  | "font"
  | "font-size"
  | "gradient"
  | "icon-color"
  | "line-height"
  | "opacity"
  | "perspective"
  | "portfolio-theme"
  | "radius"
  | "scale"
  | "shadow"
  | "spacing"
  | "surface"
  | "tracking"
  | "transition"
  | "weight"
>;

export type ThemeScopeValue = {
  mode?: ThemeScopeMode;
  theme?: AppearanceValue<"theme">;
  brand?: ThemeScopeBrand;
  appearance: ThemeScopeAppearance;
};

export type ThemeScopeProps = ComponentPropsWithoutRef<"div"> & {
  /** Leave out to inherit. A device-following "system" mode belongs to the document root. */
  mode?: ThemeScopeMode;
  theme?: AppearanceValue<"theme">;
  /** Leave out to inherit. */
  brand?: ThemeScopeBrand;
  /** Overrides the inherited appearance key by key. Remove a key to reset it. */
  appearance?: ThemeScopeAppearance;
};
