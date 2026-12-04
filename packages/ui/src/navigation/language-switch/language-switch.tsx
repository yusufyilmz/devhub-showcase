"use client";

import { type Locale, localeCookieName, localeNames } from "@shared/i18n";

import { StudioButton } from "../../buttons/studio-button";

type LanguageSwitchProps = {
  /** The interface locale on this page. */
  locale: Locale;
  /** Homepage links for each locale: `/` for English and `/tr` for Turkish. */
  hrefs: Record<Locale, string>;
  /** Signed-in accounts also save the choice to their preferences. */
  signedIn?: boolean;
  /** Accessible label, supplied by the caller's catalog. */
  label: string;
};

const cookieAgeSeconds = 60 * 60 * 24 * 365;

async function saveAccountLocale(locale: Locale) {
  const current = await fetch("/api/account-preferences", { cache: "no-store" });
  if (!current.ok) return;
  const { accountId } = (await current.json()) as { accountId?: string };
  if (!accountId) return;
  await fetch("/api/account-preferences", {
    body: JSON.stringify({ accountId, preferences: { locale } }),
    headers: { "Content-Type": "application/json" },
    method: "PATCH",
  });
}

/** Switches between the two homepages; the cookie keeps the choice on other pages. */
export function LanguageSwitch({ locale, hrefs, signedIn = false, label }: LanguageSwitchProps) {
  const target: Locale = locale === "tr" ? "en" : "tr";
  return (
    <StudioButton
      aria-label={label}
      href={hrefs[target]}
      lang={target}
      onClick={() => {
        // The server reads this cookie on the next request, so it must be a real document cookie.
        // biome-ignore lint/suspicious/noDocumentCookie: the server needs a readable cookie for the next request
        document.cookie = `${localeCookieName}=${target}; Path=/; Max-Age=${cookieAgeSeconds}; SameSite=Lax`;
        if (signedIn) saveAccountLocale(target).catch(() => undefined);
      }}
      size="sm"
      variant="ghost"
    >
      {localeNames[target]}
    </StudioButton>
  );
}
