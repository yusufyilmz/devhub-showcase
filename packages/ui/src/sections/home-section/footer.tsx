import { ArrowUpRight } from "lucide-react";

import { getPortfolioCopy } from "@shared/config";
import { format, getMessages } from "@shared/i18n";

import { Brand, Footer } from "../../navigation";
import { footerStyles } from "../../navigation/footer/styles";
import type { HomeFooterOptions } from "./types";

export function HomeFooter({ action, createHref, locale = "en" }: HomeFooterOptions) {
  const { homeFooter } = getMessages(locale).home;
  const legal = getMessages(locale).legal;
  const home = locale === "tr" ? "/tr" : "/";
  return (
    <Footer
      action={
        createHref && (
          <a className={footerStyles.action} href={createHref}>
            {homeFooter.createWebsite}
            <ArrowUpRight aria-hidden="true" size={14} />
          </a>
        )
      }
      brand={<Brand />}
      credit={format(homeFooter.credit, { year: new Date().getFullYear() })}
      description={homeFooter.description}
      groups={[
        {
          links: [
            {
              href: action.href,
              label: action.signedIn ? homeFooter.openStudio : homeFooter.signIn,
            },
            { href: "/studio/billing", label: homeFooter.plans },
          ],
          title: homeFooter.studio,
        },
        {
          links: [
            { href: `${home}#examples`, label: homeFooter.websiteExamples },
            { href: `${home}#features`, label: homeFooter.exploreStudioFeatures },
            { href: `${home}#section-library`, label: homeFooter.exploreHowItWorks },
          ],
          title: homeFooter.explore,
        },
        {
          links: [
            { href: `${home}#questions`, label: homeFooter.commonQuestions },
            { href: "/auth/privacy", label: legal.privacy.title },
            { href: "/auth/terms", label: legal.terms.title },
            {
              external: true,
              href: "https://github.com/yusufyilmz/devhub-showcase",
              label: homeFooter.sourceOnGitHub,
            },
          ],
          title: homeFooter.resources,
        },
      ]}
      navigationLabel={getPortfolioCopy(locale).footerNavigation}
    />
  );
}
