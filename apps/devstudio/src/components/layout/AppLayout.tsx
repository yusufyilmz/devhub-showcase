"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";

import { PageLayout } from "@mystudio/ui/page-shell";
import { themeBootstrapScript } from "@mystudio/ui/theme/document";

import { themeStorage } from "../../lib/account/theme-storage";
import { getRouteAppearance } from "../../lib/site/site-paths";
import { PageProviders } from "../../providers/page/PageProviders";
import { EmbeddedDocument } from "../embedded-document";
import type { AppLayoutProps } from "./types";

const portfolioAnchor = (index: number) => `page-section-${index}`;

/** Studio's root layout: the app's providers around the shared page frame. */
export function AppLayout({
  accountTheme,
  appearance,
  bodyClassName,
  children,
  companion,
  customDomain = false,
  defaultTheme: serverTheme,
  defaultMode: serverMode = "light",
  documentLanguage,
  embed = false,
  footer,
  header,
  locale,
  portfolioTheme,
  skipLabel,
  structuredData,
  request,
}: AppLayoutProps) {
  const pathname = usePathname();
  // The root layout stays mounted during navigation. Server defaults only belong to the initial URL.
  const [initialPathname] = useState(pathname);
  const { defaultMode, defaultTheme } =
    !embed && customDomain
      ? { defaultMode: "light" as const, defaultTheme: undefined }
      : !embed && pathname && pathname !== initialPathname
        ? getRouteAppearance(pathname)
        : { defaultMode: serverMode, defaultTheme: serverTheme };
  const frame = { companion, footer, header, pointer: { circle: true }, skipLabel };
  const providers = {
    accent: appearance.accent,
    defaultMode,
    locale,
    portfolioTheme,
    request,
  };
  if (embed) {
    return (
      <EmbeddedDocument
        appearance={appearance}
        bodyClassName={bodyClassName}
        documentLanguage={documentLanguage}
        portfolioTheme={portfolioTheme}
      >
        <PageProviders {...providers} defaultTheme={defaultTheme}>
          <PageLayout {...frame} embed lang={documentLanguage}>
            {children}
          </PageLayout>
        </PageProviders>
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
    <PageProviders {...providers} defaultTheme={defaultTheme ?? null}>
      <PageLayout
        {...frame}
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
        navigator={{ getFallbackId: portfolioAnchor }}
        structuredData={structuredData}
      >
        {children}
      </PageLayout>
    </PageProviders>
  );
}
