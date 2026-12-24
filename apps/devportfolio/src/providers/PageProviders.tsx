"use client";

import type { ReactNode } from "react";

import { LocaleProvider } from "@internal/config/i18n/react";
import { ThemeProvider } from "@mystudio/ui/theme/provider";
import { ToastProvider } from "@mystudio/ui/toast";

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
      <ThemeProvider accent="cyan" defaultMode={mode} defaultTheme={theme} store={themeStore}>
        <ToastProvider>{children}</ToastProvider>
      </ThemeProvider>
    </LocaleProvider>
  );
}
