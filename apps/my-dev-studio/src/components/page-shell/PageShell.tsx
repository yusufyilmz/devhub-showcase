"use client";

import { useMemo } from "react";

import { themeBootstrapScript } from "@internal/runtime/storage";
import { safeJson } from "@internal/utils";
import { MouseCircle } from "@mydevstudio/ui/mouse-circle";

import { EmbeddedDocument } from "./EmbeddedDocument";
import { PageProviders } from "./PageProviders";
import { getPublicThemeStyle } from "./page-theme";
import type { PageShellOptions } from "./types";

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
