import type { ThemeOverrides } from "@mystudio/ui/theme/document";

export function readAccountTheme(values: Record<string, unknown> = {}): ThemeOverrides {
  const mode = values.mode;
  return {
    activeMode:
      mode === "light" || mode === "dark" || mode === "system" || mode === null ? mode : undefined,
    themePreferences: Object.fromEntries(
      Object.entries(values)
        .filter(
          ([key, value]) =>
            key.startsWith("theme:") && (typeof value === "string" || value === null),
        )
        .map(([key, value]) => [key.slice(6), value]),
    ),
  };
}
