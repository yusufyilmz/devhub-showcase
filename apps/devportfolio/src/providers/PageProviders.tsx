"use client";

import type { ReactNode } from "react";

import { LocaleProvider } from "@internal/config/i18n/react";
import { NotificationProvider } from "@internal/runtime/notifications";
import { StudioRequestProvider } from "@internal/runtime/studio";
import { ThemeProvider } from "@internal/runtime/user";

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
        <NotificationProvider>
          <StudioRequestProvider>{children}</StudioRequestProvider>
        </NotificationProvider>
      </ThemeProvider>
    </LocaleProvider>
  );
}
