import type { ReactNode } from "react";

import { ArrowUpRight } from "lucide-react";

import { format, getMessages, type Locale } from "@shared/i18n";
import { getPortfolioCopy } from "@shared/types";

import { Brand } from "../../navigation/brand";
import { Link } from "../../navigation/link";
import { Footer } from "./Footer";
import { FooterThemeMode } from "./FooterThemeMode";

export type ProductFooterProps = {
  action: { href: string; signedIn: boolean };
  createHref?: string;
  language?: ReactNode;
  locale?: Locale;
};

export function ProductFooter({ action, createHref, language, locale = "en" }: ProductFooterProps) {
  const {
    home: { homeFooter },
    legal,
  } = getMessages(locale);
  const home = locale === "tr" ? "/tr" : "/";
  return (
    <Footer
      action={
        createHref && (
          <Link
            className="inline-flex items-center gap-xs text-sm font-medium no-underline hover:underline"
            href={createHref}
            prefetch={false}
          >
            {homeFooter.createWebsite}
            <ArrowUpRight aria-hidden="true" size={14} />
          </Link>
        )
      }
      brand={<Brand href={home} />}
      contentClassName="mx-auto w-full max-w-[1200px]"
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
      settings={
        <div className="flex flex-wrap items-center gap-s md:me-[var(--footer-control-inset,0px)]">
          <FooterThemeMode />
          {language}
        </div>
      }
      viewport="responsive"
    />
  );
}
