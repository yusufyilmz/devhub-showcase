"use client";

import { type ComponentPropsWithoutRef, useSyncExternalStore } from "react";

import { type PageForgeSettings, pageForgeSectionThemeSchema } from "@internal/types/page";
import { getPortfolioThemeAppearance } from "@internal/types/portfolio/themes";
import { ThemeScope } from "@mydevstudio/ui/theme-scope";

const query = "(prefers-color-scheme: dark)";
const light = () => false;

function prefersDark() {
  return window.matchMedia?.(query).matches ?? false;
}

function subscribe(listener: () => void) {
  const media = window.matchMedia?.(query);
  media?.addEventListener("change", listener);
  return () => media?.removeEventListener("change", listener);
}

export function useSystemPageForgeTheme() {
  return useSyncExternalStore(subscribe, prefersDark, light) ? "dark" : "light";
}

// A same-origin Site Builder thumbnail can preview unsaved defaults. Standalone
// previews and visitor pages have no frame marker and use only their snapshot.
function observeThumbnail(refresh: () => void) {
  const frame = window.frameElement;
  if (!frame?.hasAttribute("data-site-appearance")) return () => {};
  const observer = new MutationObserver(refresh);
  observer.observe(frame, { attributeFilter: ["data-site-appearance"] });
  return () => observer.disconnect();
}
const readThumbnail = () => window.frameElement?.getAttribute("data-site-appearance") ?? null;
function thumbnailTheme(raw: string | null) {
  if (!raw) return;
  try {
    return pageForgeSectionThemeSchema.safeParse(JSON.parse(raw)).data;
  } catch {
    return undefined;
  }
}

export function PageForgeTheme({
  theme,
  appearance,
  ...props
}: ComponentPropsWithoutRef<"div"> & {
  theme: PageForgeSettings["theme"];
  appearance?: PageForgeSettings["appearance"];
}) {
  const system = useSystemPageForgeTheme();
  const live = thumbnailTheme(useSyncExternalStore(observeThumbnail, readThumbnail, () => null));
  const choice = live?.mode ?? theme;
  const mode = choice === "system" ? system : choice;
  const { brand, theme: pack, mode: _mode, ...options } = live ?? { ...appearance, mode: theme };
  const portfolio = options["portfolio-theme"];
  return (
    <ThemeScope
      {...props}
      appearance={portfolio ? { ...getPortfolioThemeAppearance(portfolio), ...options } : options}
      brand={brand}
      mode={mode}
      theme={pack}
    />
  );
}
