import type { ComponentPropsWithoutRef } from "react";

import type { AppearanceValue, SavedAppearance } from "../../variables";

export type ThemeScopeMode = "light" | "dark";
export type ThemeScopeBrand = AppearanceValue<"brand">;

/** Saved settings that CSS can apply to any element. Mode, theme and brand are scope props. */
export type ThemeScopeAppearance = Omit<SavedAppearance, "accent" | "brand" | "mode" | "theme">;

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
