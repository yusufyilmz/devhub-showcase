"use client";

import { useEffect, useMemo } from "react";

import { themeBootstrapScript } from "@shared/runtime/storage";
import { safeJson } from "@shared/utils";

import { MouseCircle } from "../../customizers/mouse-circle";
import { PageProviders } from "../../providers";
import { getPublicThemeStyle } from "./page-theme";
import type { EmbeddedDocumentOptions, PageShellOptions } from "./types";

/**
 * Light/dark mode is the viewer's choice, not the page's. Every page uses this default until the
 * viewer picks a mode, so moving between pages never flips the mode.
 */
const viewerDefaultTheme = "light" as const;

function EmbeddedDocument({
  appearance,
  bodyClassName,
  children,
  documentLanguage,
  portfolioTheme,
  themeStyle,
  request,
}: EmbeddedDocumentOptions) {
  useEffect(() => {
    const root = document.documentElement;
    const previous = {
      accent: root.dataset.accent,
      lang: root.lang,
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
      if (previous.accent) root.dataset.accent = previous.accent;
      else delete root.dataset.accent;
      if (previous.theme) root.dataset.theme = previous.theme;
      else delete root.dataset.theme;
      if (previous.portfolioTheme) root.dataset.portfolioTheme = previous.portfolioTheme;
      else delete root.dataset.portfolioTheme;
    };
  }, [appearance, documentLanguage, portfolioTheme, themeStyle]);

  return (
    <div className={bodyClassName}>
      <PageProviders
        accent={appearance.accent}
        defaultTheme={viewerDefaultTheme}
        portfolioTheme={portfolioTheme}
        request={request}
      >
        <MouseCircle />
        {children}
      </PageProviders>
    </div>
  );
}

export function PageShell({
  appearance,
  bodyClassName,
  children,
  documentLanguage,
  embed = false,
  portfolioTheme,
  structuredData,
  request,
}: PageShellOptions) {
  const themeStyle = useMemo(
    () => getPublicThemeStyle(portfolioTheme, appearance.accent),
    [appearance.accent, portfolioTheme],
  );

  if (embed) {
    return (
      <EmbeddedDocument
        appearance={appearance}
        bodyClassName={bodyClassName}
        documentLanguage={documentLanguage}
        portfolioTheme={portfolioTheme}
        request={request}
        themeStyle={themeStyle}
      >
        {children}
      </EmbeddedDocument>
    );
  }

  const themeScript = themeBootstrapScript(viewerDefaultTheme).replace(/</g, "\\u003c");

  return (
    <html
      data-accent={appearance.accent}
      data-platform="mydevstudio"
      data-portfolio-theme={portfolioTheme}
      data-theme={viewerDefaultTheme}
      lang={documentLanguage}
      style={themeStyle}
      suppressHydrationWarning
    >
      <body className={bodyClassName}>
        <script>{themeScript}</script>
        {structuredData ? (
          <script type="application/ld+json">{safeJson(structuredData)}</script>
        ) : null}
        <PageProviders
          accent={appearance.accent}
          defaultTheme={viewerDefaultTheme}
          portfolioTheme={portfolioTheme}
          request={request}
        >
          <MouseCircle />
          {children}
        </PageProviders>
      </body>
    </html>
  );
}
