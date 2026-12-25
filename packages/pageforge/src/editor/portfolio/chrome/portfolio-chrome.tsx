import { getMessages } from "@internal/config/i18n";
import { getPortfolioCopy, type PortfolioProfile } from "@internal/types";
import { FooterPlatform } from "@mystudio/ui/footer";

import { PortfolioThemeSettingsToggle } from "./PortfolioThemeToggle";

/** The profile and viewer can use different languages. The host owns both and the Studio routes. */
export function getPortfolioChrome({ portfolioLanguage }: PortfolioProfile) {
  const labels = getPortfolioCopy(portfolioLanguage);
  const { homeFooter } = getMessages(portfolioLanguage === "tr" ? "tr" : "en").home;
  return {
    actions: (
      <PortfolioThemeSettingsToggle
        labels={{ dark: labels.switchDark, light: labels.switchLight }}
      />
    ),
    labels,
    platform: (
      <FooterPlatform
        actionHref="/login"
        actionLabel={homeFooter.createWebsite}
        description={homeFooter.platformTagline}
        homeHref="/"
      />
    ),
  };
}
