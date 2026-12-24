import { type AppearanceMode, isAppearanceValue } from "../model/appearance";
import { cleanThemePreferences, type ThemePreferences } from "../model/preferences";

/** The visitor's saved choices. `null` leaves the mode to the page. */
export type ThemeSettings = {
  activeMode: AppearanceMode | null;
  themePreferences: ThemePreferences;
};

/*
 * The one owner of the saved record, `{ state: ThemeSettings, version }`. The store and the
 * bootstrap script both read and write it through this module.
 */
export function writeThemeRecord(settings: ThemeSettings, version: number) {
  return JSON.stringify({ state: settings, version });
}

/** Cleaned choices, or `null` when the record is missing, damaged or from another version. */
export function readThemeRecord(raw: string | null, version: number): ThemeSettings | null {
  try {
    const record = JSON.parse(raw ?? "null");
    if (record?.version !== version || !record.state) return null;
    const { activeMode, themePreferences } = record.state;
    return {
      activeMode: isAppearanceValue("mode", activeMode) ? activeMode : null,
      themePreferences: cleanThemePreferences(themePreferences),
    };
  } catch {
    return null;
  }
}

/** Script text that declares `state` with the saved record's choices, before React loads. */
export function themeRecordScript(storageKey: string, version: number) {
  return `let state;
    try {
      const record = JSON.parse(localStorage.getItem(${JSON.stringify(storageKey)}) || "null");
      if (record?.version === ${version}) state = record.state;
    } catch {}`;
}
