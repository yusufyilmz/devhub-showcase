import { env } from "@shared/env";
import { getMessages } from "@shared/i18n";

import { StudioButton } from "../../buttons/studio-button";
import { Brand, Header } from "../../navigation";
import { LanguageSwitch } from "../../navigation/language-switch";
import { ThemeToggle } from "../../theme";
import type { HomeHeaderOptions } from "./types";

export function HomeHeader({ action, accountMenu, locale = "en", saveLocale }: HomeHeaderOptions) {
  const { homeHeader, homeLanding } = getMessages(locale).home;
  // One link per homepage section, in page order.
  const { nav } = homeLanding;
  const links = [
    { href: "#examples", label: nav.examples },
    { href: "#start", label: nav.start },
    { href: "#features", label: nav.studio },
    { href: "#themes", label: nav.themes },
    { href: "#section-library", label: nav.sections },
    { href: "#questions", label: homeHeader.navQuestions },
  ];
  return (
    <Header
      actions={
        <>
          <StudioButton
            className={action.signedIn && accountMenu ? "@max-[760px]:hidden" : undefined}
            href={action.href}
            size="sm"
            variant="outline"
          >
            {action.signedIn ? homeHeader.myStudio : homeHeader.signIn}{" "}
            <span aria-hidden="true">↗</span>
          </StudioButton>
          <LanguageSwitch
            hrefs={{ en: "/", tr: "/tr" }}
            label={homeHeader.switchLanguage}
            locale={locale}
            saveLocale={saveLocale}
          />
          {(!action.signedIn || !accountMenu || env.NODE_ENV === "development") && (
            <div className="@max-[760px]:hidden">
              <ThemeToggle
                labels={{ dark: homeHeader.switchToDark, light: homeHeader.switchToLight }}
              />
            </div>
          )}
          {accountMenu}
        </>
      }
      brand={<Brand />}
      links={links}
    />
  );
}
