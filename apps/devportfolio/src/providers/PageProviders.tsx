"use client";

import type { ReactNode } from "react";

import { LocaleProvider } from "@internal/config/i18n/react";
import { PageProviders as SharedPageProviders } from "@mystudio/ui/page-shell";

import { themeStore } from "../features/theme/theme-store";

type Props = {
  children: ReactNode;
  locale: "en" | "tr";
  mode: "light" | "dark";
  theme: "platform" | "paper";
};

export function PageProviders({ children, locale, mode, theme }: Props) {
  return (
    <LocaleProvider locale={locale}>
      <SharedPageProviders accent="cyan" defaultMode={mode} defaultTheme={theme} store={themeStore}>
        {children}
      </SharedPageProviders>
    </LocaleProvider>
  );
}
