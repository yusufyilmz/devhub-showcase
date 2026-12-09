import type { UiThemeSettings } from "@shared/mezatonline-lib/repositories/theme-settings";

import { defaultAppearance } from "./appearance";
import { saveAppearance } from "./appearance-client";
import { applyThemePreferences } from "./apply-theme-preferences";

/** Apply persisted account/store theme to the document and local caches. */
export function applyUiThemeSettings(settings: UiThemeSettings | null | undefined) {
  if (!settings) return;

  const palette = settings.appearance?.palette ?? defaultAppearance.palette;
  const radius = settings.appearance?.radius ?? defaultAppearance.radius;
  const mouseCircle = settings.appearance?.mouseCircle ?? defaultAppearance.mouseCircle ?? false;
  saveAppearance({ mouseCircle, palette, radius });

  if (settings.preferences) {
    applyThemePreferences(settings.preferences);
  }
}
