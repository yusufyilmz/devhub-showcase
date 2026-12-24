import type { Locale } from "@internal/config/i18n";
import type { ProfileSnapshot } from "@internal/types";

import { themeStorage } from "@/features/account/theme-storage";
import { getExampleForPath } from "@/features/platform/examples/data";
import { getRouteAppearance, isStudioPath } from "@/features/site/utils/site-paths";

function profileStorageKey(id: string | undefined) {
  return id && id !== "main" ? `${themeStorage.name}:${id}` : themeStorage.name;
}
export function getPagePresentation(
  path: string,
  platform: boolean,
  snapshot: ProfileSnapshot | null,
  interfaceLocale: Locale = "en",
) {
  const example = getExampleForPath(path);
  const profile = example?.profile ?? snapshot?.profile;
  const editing = isStudioPath(path) || path.endsWith("/edit");
  // Platform and workspace pages use the interface locale; visitor portfolios keep their own.
  const interfacePage = editing || (platform && !example);
  const { defaultMode, defaultTheme } = getRouteAppearance(path);
  const portfolioMode = interfacePage ? undefined : profile?.appearance?.defaultTheme;
  const appearance = (editing ? undefined : profile?.appearance) ?? {
    accent: "cyan" as const,
    defaultTheme: "light" as const,
  };
  const storageKey = example
    ? `${themeStorage.name}:example-theme:${example.slug}`
    : platform || !snapshot
      ? themeStorage.name
      : profileStorageKey(snapshot.id);
  return {
    appearance,
    defaultMode: portfolioMode ?? defaultMode,
    defaultTheme,
    documentLanguage: interfacePage ? interfaceLocale : (profile?.portfolioLanguage ?? "en"),
    example,
    portfolioTheme: interfacePage ? undefined : (profile?.appearance?.theme ?? "studio"),
    profile,
    storageKey,
  };
}
