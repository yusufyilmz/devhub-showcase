"use client";

import { MouseCircle } from "@mydevstudio/ui/mouse-circle";

import { PageProviders } from "./PageProviders";
import type { EmbeddedDocumentOptions } from "./types";
import { useEmbeddedDocumentTheme } from "./use-embedded-document-theme";

export function EmbeddedDocument({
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
  useEmbeddedDocumentTheme({ appearance, documentLanguage, portfolioTheme, themeStyle });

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
