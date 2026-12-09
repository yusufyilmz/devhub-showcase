import { type ThemePreferences, themeOptions, themePreferenceAliases } from "@/app/runtime/storage";

function attributeName(key: keyof typeof themeOptions) {
  return key === "container" ? "container-size" : key;
}

/** Apply persisted design tokens to `document.documentElement`. */
export function applyThemePreferences(preferences: ThemePreferences) {
  const root = document.documentElement;
  for (const key of Object.keys(themeOptions) as (keyof typeof themeOptions)[]) {
    if (key === "theme") continue;
    const value = preferences[key];
    if (!value) continue;
    const allowed = themeOptions[key] as readonly string[];
    if (!allowed.includes(value)) continue;

    const alias = themePreferenceAliases[key]?.[value];
    const resolved = alias ?? value;

    if (key === "brand") {
      root.dataset.accent = value;
      continue;
    }
    root.setAttribute(`data-${attributeName(key)}`, resolved);
    if (key === "scale" && Number.isFinite(Number(value))) {
      root.style.setProperty("--text-scale", String(Number(value) / 100));
    }
  }
}

export function clearThemePreference(key: keyof typeof themeOptions) {
  if (key === "theme") return;
  const root = document.documentElement;
  if (key === "brand") {
    delete root.dataset.accent;
    return;
  }
  root.removeAttribute(`data-${attributeName(key)}`);
  if (key === "scale") root.style.removeProperty("--text-scale");
}

export function clearThemePreferences() {
  for (const key of Object.keys(themeOptions) as (keyof typeof themeOptions)[]) {
    clearThemePreference(key);
  }
}
