import type { ComponentPropsWithoutRef } from "react";

import type { AppearanceValue, EffectPreference } from "../model/appearance";
import type { ThemePreferences } from "../model/preferences";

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
  isolated?: boolean;
  mode?: ThemeScopeMode;
  theme?: AppearanceValue<"theme">;
  brand?: ThemeScopeBrand;
  appearance: ThemeScopeAppearance;
};

export type ThemeScopeProps = ComponentPropsWithoutRef<"div"> & {
  /** Start a separate preview without the host palette, font or spacing. Motion limits still apply. */
  isolated?: boolean;
  /** Leave out to inherit. A device-following "system" mode belongs to the document root. */
  mode?: ThemeScopeMode;
  theme?: AppearanceValue<"theme">;
  /** Leave out to inherit. */
  brand?: ThemeScopeBrand;
  /** Overrides the inherited appearance key by key. Remove a key to reset it. */
  appearance?: ThemeScopeAppearance;
};
