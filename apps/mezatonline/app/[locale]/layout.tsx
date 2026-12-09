import "@/app/styles/globals.css";

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Script from "next/script";

import { loadAccountThemeSettings } from "@shared/mezatonline-lib/services/marketplace";

import { getMessages, isLocale } from "@mezatonline/i18n";

import { readVerifiedSession } from "@/app/auth/session";
import { ThemeProvider } from "@/app/components/theme-provider";
import { LocaleThemeShell } from "@/app/layout/page/locale-theme-shell";
import { appearanceBootScript } from "@/app/lib/appearance-boot";

import { saveAccountThemeSettingsAction } from "./theme/actions";

// The shared navigation renders the current query and session on the first request.
export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "tr" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const messages = getMessages(raw);
  return {
    description: messages.meta.description,
    robots: { follow: false, index: false },
    title: messages.meta.title,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const session = await readVerifiedSession();
  const initialTheme =
    session &&
    (await loadAccountThemeSettings(session.client, session.userId).then((result) => result.data));

  return (
    <html lang={locale} suppressHydrationWarning>
      <body data-locale={locale}>
        <Script id="mezatonline-appearance" strategy="beforeInteractive">
          {appearanceBootScript}
        </Script>
        <ThemeProvider>
          <LocaleThemeShell
            initialSettings={initialTheme ?? null}
            persist={saveAccountThemeSettingsAction}
          >
            {children}
          </LocaleThemeShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
