"use client";

import { useEffect } from "react";

import type { PortfolioTheme } from "@internal/types";

import type { PageAppearance } from "../page-shell/types";

/** Apply document-level theme attributes for hosts that already own `html`, and restore them on unmount. */
export function useEmbeddedDocumentTheme({
  appearance,
  documentLanguage,
  portfolioTheme,
}: {
  appearance: PageAppearance;
  documentLanguage: string;
  portfolioTheme?: PortfolioTheme;
}) {
  useEffect(() => {
    const root = document.documentElement;
    const previous = {
      accent: root.dataset.accent,
      brand: root.dataset.brand,
      lang: root.lang,
      mode: root.dataset.mode,
      portfolioTheme: root.dataset.portfolioTheme,
      previewAccent: root.dataset.previewAccent,
      theme: root.dataset.theme,
    };
    root.lang = documentLanguage;
    root.dataset.accent = appearance.accent;
    if (portfolioTheme) {
      root.dataset.portfolioTheme = portfolioTheme;
      root.dataset.previewAccent = appearance.accent;
    } else {
      delete root.dataset.portfolioTheme;
      delete root.dataset.previewAccent;
    }
    return () => {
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
      if (previous.previewAccent) root.dataset.previewAccent = previous.previewAccent;
      else delete root.dataset.previewAccent;
    };
  }, [appearance, documentLanguage, portfolioTheme]);
}
