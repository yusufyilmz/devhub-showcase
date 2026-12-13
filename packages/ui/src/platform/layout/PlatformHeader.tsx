import { ArrowUpRight } from "lucide-react";

import { getMessages } from "@shared/i18n";

import { Button } from "../../actions/button";
import { PageHeader } from "../../layout/header/PageHeader";
import { ThemeToggle } from "../../navigation/theme-toggle";
import type { PlatformHeaderProps } from "./types";

export function PlatformHeader({
  action,
  accountMenu,
  headerLanguage,
  homePage,
  locale = "en",
}: PlatformHeaderProps) {
  const {
    homeHeader,
    homeLanding: { nav },
  } = getMessages(locale).home;
  const home = locale === "tr" ? "/tr" : "/";
  const prefix = homePage ? "" : home;
  return (
    <PageHeader
      actions={
        <>
          <Button
            className={accountMenu ? "max-md:hidden" : undefined}
            href={action?.href ?? "/login"}
            size="lg"
            variant="outline"
          >
            {action?.signedIn ? homeHeader.myStudio : homeHeader.signIn}
            <ArrowUpRight aria-hidden="true" size={14} />
          </Button>
          {accountMenu}
        </>
      }
      context="public"
      home={home}
      links={[
        { href: `${prefix}#examples`, label: nav.examples },
        { href: `${prefix}#start`, label: nav.start },
        { href: `${prefix}#features`, label: nav.studio },
        { href: `${prefix}#themes`, label: nav.themes },
        { href: `${prefix}#section-library`, label: nav.sections },
        { href: `${prefix}#questions`, label: homeHeader.navQuestions },
      ]}
      menuLabel={locale === "tr" ? "Menüyü aç" : "Open navigation"}
      navigationLabel={locale === "tr" ? "Ana menü" : "Main navigation"}
      settings={
        <>
          {headerLanguage && <div className="hidden md:block">{headerLanguage}</div>}
          <ThemeToggle
            labels={{ dark: homeHeader.switchToDark, light: homeHeader.switchToLight }}
          />
        </>
      }
    />
  );
}
