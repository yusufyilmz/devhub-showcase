import "../styles/globals.css";

import type { Metadata } from "next";
import localFont from "next/font/local";
import { cookies } from "next/headers";
import type { ReactNode } from "react";

import { getLocale } from "../lib/locale";
import { Providers } from "./Providers";

const sans = localFont({
  src: "../styles/fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const mono = localFont({
  src: "../styles/fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  robots: { follow: false, index: false },
  title: { default: "MyDevPortfolio", template: "%s · MyDevPortfolio" },
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const [locale, jar] = await Promise.all([getLocale(), cookies()]);
  const mode = jar.get("mvp-mode")?.value === "light" ? "light" : "dark";
  const theme = jar.get("mvp-theme")?.value === "paper" ? "paper" : "platform";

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
        <Providers locale={locale} mode={mode} theme={theme}>
          {children}
        </Providers>
      </body>
    </html>
  );
}
