import "../styles/globals.css";

import type { Metadata } from "next";
import localFont from "next/font/local";
import { cookies } from "next/headers";
import type { ReactNode } from "react";

import { appConfig } from "../config";
import { PageProviders } from "../providers/PageProviders";
import { getLocale } from "../utils/locale";

const sans = localFont({
  src: "../fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const mono = localFont({
  src: "../fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  robots: { follow: false, index: false },
  title: { default: appConfig.brand.name, template: appConfig.brand.titleTemplate },
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const [locale, jar] = await Promise.all([getLocale(), cookies()]);
  const mode =
    jar.get(appConfig.cookies.mode.name)?.value === appConfig.theme.lightMode
      ? appConfig.theme.lightMode
      : appConfig.theme.defaultMode;
  const theme =
    jar.get(appConfig.cookies.theme.name)?.value === appConfig.theme.paperTheme
      ? appConfig.theme.paperTheme
      : appConfig.theme.defaultTheme;

  return (
    <html
      className={mode === "dark" ? "dark" : undefined}
      data-accent="cyan"
      data-mode={mode}
      data-platform="mydevstudio"
      data-theme={theme}
      lang={locale}
    >
      <body className={`${sans.variable} ${mono.variable} antialiased`}>
        <PageProviders locale={locale} mode={mode} theme={theme}>
          {children}
        </PageProviders>
      </body>
    </html>
  );
}
