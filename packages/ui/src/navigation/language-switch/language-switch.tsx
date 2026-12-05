"use client";

import { Check, ChevronDown, Globe } from "lucide-react";

import { type Locale, localeCookieName, localeNames, locales } from "@shared/i18n";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../components/dropdown-menu";

type LanguageSwitchProps = {
  /** The interface locale on this page. */
  locale: Locale;
  /** Homepage links for each locale: `/` for English and `/tr` for Turkish. */
  hrefs: Record<Locale, string>;
  /** Signed-in accounts pass a save function from the app; guests omit it. */
  saveLocale?: (locale: Locale) => Promise<unknown> | undefined;
  /** Accessible label, supplied by the caller's catalog. */
  label: string;
};

const cookieAgeSeconds = 60 * 60 * 24 * 365;

const styles = {
  check: "ms-auto size-3.5 shrink-0 text-primary",
  code: "text-[11px] uppercase opacity-50",
  item: "flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-[13px] text-foreground/70 no-underline! data-[current=true]:bg-primary/[0.09] data-[current=true]:font-medium data-[current=true]:text-[color-mix(in_srgb,var(--primary)_68%,var(--foreground))] focus:bg-foreground/[0.05] focus:text-foreground",
  panel:
    "z-[120] min-w-44 rounded-xl border border-foreground/[0.08] bg-card/95 p-1.5 shadow-[0_16px_40px_-12px_color-mix(in_srgb,var(--foreground)_25%,transparent)] backdrop-blur-xl",
  trigger:
    "flex h-9 items-center gap-1.5 rounded-[10px] px-2.5 text-[13px] font-medium text-foreground/70 ring-1 ring-foreground/10 ring-inset transition-colors hover:bg-foreground/[0.05] hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&[data-state=open]>svg:last-child]:rotate-180",
} as const;

/** Globe + language code; the menu lists every interface language and keeps the choice in a cookie. */
export function LanguageSwitch({ locale, hrefs, saveLocale, label }: LanguageSwitchProps) {
  const choose = (target: Locale) => {
    // The server reads this cookie on the next request, so it must be a real document cookie.
    // biome-ignore lint/suspicious/noDocumentCookie: the server needs a readable cookie for the next request
    document.cookie = `${localeCookieName}=${target}; Path=/; Max-Age=${cookieAgeSeconds}; SameSite=Lax`;
    if (saveLocale) Promise.resolve(saveLocale(target)).catch(() => undefined);
  };
  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label={label} className={styles.trigger}>
        <Globe aria-hidden="true" className="size-4" strokeWidth={1.6} />
        <span className="uppercase">{locale}</span>
        <ChevronDown
          aria-hidden="true"
          className="size-3 opacity-50 transition-transform"
          strokeWidth={2}
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className={styles.panel}
        collisionPadding={12}
        sideOffset={12}
      >
        {locales.map((code) => (
          <DropdownMenuItem asChild key={code}>
            <a
              aria-current={code === locale ? "true" : undefined}
              className={styles.item}
              data-current={code === locale}
              href={hrefs[code]}
              lang={code}
              onClick={() => choose(code)}
            >
              <span>{localeNames[code]}</span>
              <span className={styles.code}>{code}</span>
              {code === locale && <Check aria-hidden="true" className={styles.check} />}
            </a>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
