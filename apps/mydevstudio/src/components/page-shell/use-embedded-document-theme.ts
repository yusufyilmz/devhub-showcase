"use client";

import { type CSSProperties, useEffect } from "react";

import type { PortfolioTheme } from "@internal/types";

import type { PageAppearance } from "./types";

/** Apply document-level theme attributes for hosts that already own `html`, and restore them on unmount. */
export function useEmbeddedDocumentTheme({
  appearance,
  documentLanguage,
  portfolioTheme,
  themeStyle,
}: {
  appearance: PageAppearance;
  documentLanguage: string;
  portfolioTheme?: PortfolioTheme;
  themeStyle?: CSSProperties;
}) {
  useEffect(() => {
    const root = document.documentElement;
    const previous = {
      accent: root.dataset.accent,
      brand: root.dataset.brand,
      lang: root.lang,
      mode: root.dataset.mode,
      portfolioTheme: root.dataset.portfolioTheme,
      theme: root.dataset.theme,
    };
    root.lang = documentLanguage;
    root.dataset.accent = appearance.accent;
    if (portfolioTheme) root.dataset.portfolioTheme = portfolioTheme;
    else delete root.dataset.portfolioTheme;
    const previousStyles = new Map<string, { value: string; priority: string }>();
    for (const [key, value] of Object.entries(themeStyle ?? {})) {
      if (value == null) continue;
      previousStyles.set(key, {
        priority: root.style.getPropertyPriority(key),
        value: root.style.getPropertyValue(key),
      });
      root.style.setProperty(key, String(value));
    }
    return () => {
      for (const [key, { value, priority }] of previousStyles) {
        if (value) root.style.setProperty(key, value, priority);
        else root.style.removeProperty(key);
      }
      root.lang = previous.lang;
      if (previous.brand) root.dataset.brand = previous.brand;
      else delete root.dataset.brand;
      if (previous.accent) root.dataset.accent = previous.accent;
      else delete root.dataset.accent;
      if (previous.mode) root.dataset.mode = previous.mode;
      else delete root.dataset.mode;
      if (previous.theme) root.dataset.theme = previous.theme;
      else delete root.dataset.theme;
      if (previous.portfolioTheme) root.dataset.portfolioTheme = previous.portfolioTheme;
      else delete root.dataset.portfolioTheme;
    };
  }, [appearance, documentLanguage, portfolioTheme, themeStyle]);
}
