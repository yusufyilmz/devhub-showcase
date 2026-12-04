import { getMessages } from "@shared/i18n";

import { StudioButton } from "../../buttons/studio-button";
import { Brand, Header } from "../../navigation";
import { LanguageSwitch } from "../../navigation/language-switch";
import { ThemeToggle } from "../../theme";
import type { HomeHeaderOptions } from "./types";

export function HomeHeader({ action, accountMenu, locale = "en", saveLocale }: HomeHeaderOptions) {
  const { homeHeader } = getMessages(locale).home;
  const links = [
    { href: "#examples", label: homeHeader.navExamples },
    { href: "#features", label: homeHeader.navFeatures },
    { href: "#how-it-works", label: homeHeader.navHowItWorks },
    { href: "#pricing", label: homeHeader.navPlans },
    { href: "#questions", label: homeHeader.navQuestions },
  ] as const;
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
          {(!action.signedIn || !accountMenu) && (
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
