"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";

import { MouseCircle } from "@mystudio/ui/mouse-circle";
import { Navigator } from "@mystudio/ui/navigator";
import { PageShell } from "@mystudio/ui/page-shell";
import { themeBootstrapScript } from "@mystudio/ui/theme/document";

import { themeStorage } from "../../features/account/theme-storage";
import { getRouteAppearance } from "../../features/site/utils/site-paths";
import { EmbeddedDocument } from "../embedded-document";
import { PageProviders } from "./PageProviders";
import type { PageShellOptions } from "./types";

const portfolioAnchor = (index: number) => `page-section-${index}`;

export function PageLayout({
  accountTheme,
  appearance,
  bodyClassName,
  children,
  customDomain = false,
  defaultTheme: serverTheme,
  defaultMode: serverMode = "light",
  documentLanguage,
  embed = false,
  locale,
  navigation,
  portfolioTheme,
  structuredData,
  request,
}: PageShellOptions) {
  const pathname = usePathname();
  // The root layout stays mounted during navigation. Server defaults only belong to the initial URL.
  const [initialPathname] = useState(pathname);
  const { defaultMode, defaultTheme } =
    !embed && customDomain
      ? { defaultMode: "light" as const, defaultTheme: undefined }
      : !embed && pathname && pathname !== initialPathname
        ? getRouteAppearance(pathname)
        : { defaultMode: serverMode, defaultTheme: serverTheme };
  const content = (
    <PageProviders
      accent={appearance.accent}
      defaultMode={defaultMode}
      defaultTheme={embed ? defaultTheme : (defaultTheme ?? null)}
      locale={locale}
      navigation={
        navigation === undefined && !embed ? (
          <Navigator getFallbackId={portfolioAnchor} />
        ) : (
          navigation
        )
      }
      portfolioTheme={portfolioTheme}
      request={request}
    >
      <MouseCircle />
      {children}
    </PageProviders>
  );
  if (embed) {
    return (
      <EmbeddedDocument
        appearance={appearance}
        bodyClassName={bodyClassName}
        documentLanguage={documentLanguage}
        portfolioTheme={portfolioTheme}
      >
        {content}
      </EmbeddedDocument>
    );
  }

  const initialMode = accountTheme?.activeMode;
  const initialDark =
    (initialMode === "light" || initialMode === "dark" ? initialMode : defaultMode) === "dark";
  const themeScript = themeBootstrapScript({
    accountTheme,
    fallbackMode: defaultMode,
    storageKey: themeStorage.name,
    version: themeStorage.version,
  }).replace(/</g, "\\u003c");

  return (
    <PageShell
      attributes={{
        "data-accent": appearance.accent,
        "data-platform": "mydevstudio",
        "data-portfolio-theme": portfolioTheme,
        "data-preview-accent": portfolioTheme ? appearance.accent : undefined,
        "data-theme": defaultTheme,
      }}
      bodyClassName={[bodyClassName, defaultTheme && "platform-page-background"]
        .filter(Boolean)
        .join(" ")}
      bootScript={themeScript}
      lang={documentLanguage}
      mode={initialDark ? "dark" : "light"}
      structuredData={structuredData}
    >
      {content}
    </PageShell>
  );
}
