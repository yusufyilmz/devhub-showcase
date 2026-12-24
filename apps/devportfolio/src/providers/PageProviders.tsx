"use client";

import type { ReactNode } from "react";

import { LocaleProvider } from "@internal/config/i18n/react";
import { ThemeProvider } from "@internal/runtime/theme/provider";
import { NotificationProvider } from "@mystudio/ui/toast";

type Props = {
  children: ReactNode;
  locale: "en" | "tr";
  mode: "light" | "dark";
  theme: "platform" | "paper";
};

export function PageProviders({ children, locale, mode, theme }: Props) {
  return (
    <LocaleProvider locale={locale}>
      <ThemeProvider accent="cyan" defaultMode={mode} defaultTheme={theme}>
        <NotificationProvider>{children}</NotificationProvider>
      </ThemeProvider>
    </LocaleProvider>
  );
}
