"use client";

import { useEffect, useMemo } from "react";

import { themeBootstrapScript } from "@internal/runtime/storage";
import { safeJson } from "@internal/utils";
import { MouseCircle } from "@mydevstudio/ui/mouse-circle";

import { PageProviders } from "./PageProviders";
import { getPublicThemeStyle } from "./page-theme";
import type { EmbeddedDocumentOptions, PageShellOptions } from "./types";

function EmbeddedDocument({
  appearance,
  bodyClassName,
  children,
  defaultTheme,
  defaultMode = "light",
  documentLanguage,
  navigation,
  portfolioTheme,
  themeStyle,
  request,
}: EmbeddedDocumentOptions) {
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

  return (
    <div className={bodyClassName}>
      <PageProviders
        accent={appearance.accent}
        defaultMode={defaultMode}
        defaultTheme={defaultTheme}
        navigation={navigation}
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
  accountTheme,
  appearance,
  bodyClassName,
  children,
  defaultTheme,
  defaultMode = "light",
  documentLanguage,
  embed = false,
  navigation,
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
        defaultMode={defaultMode}
        defaultTheme={defaultTheme}
        documentLanguage={documentLanguage}
        navigation={navigation}
        portfolioTheme={portfolioTheme}
        request={request}
        themeStyle={themeStyle}
      >
        {children}
      </EmbeddedDocument>
    );
  }

  const initialMode = accountTheme?.activeMode;
  const initialDark =
    (initialMode === "light" || initialMode === "dark" ? initialMode : defaultMode) === "dark";
  const themeScript = themeBootstrapScript(defaultMode, accountTheme).replace(/</g, "\\u003c");

  return (
    <html
      className={initialDark ? "dark" : undefined}
      data-accent={appearance.accent}
      data-mode={initialDark ? "dark" : "light"}
      data-platform="mydevstudio"
      data-portfolio-theme={portfolioTheme}
      data-theme={defaultTheme}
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
          defaultMode={defaultMode}
          defaultTheme={defaultTheme ?? null}
          navigation={navigation}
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
