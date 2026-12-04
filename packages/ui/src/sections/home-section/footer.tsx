import { ArrowUpRight } from "lucide-react";

import { format, getMessages } from "@shared/i18n";

import { Brand, Footer } from "../../navigation";
import type { HomeFooterOptions } from "./types";

export function HomeFooter({ action, locale = "en" }: HomeFooterOptions) {
  const { homeFooter } = getMessages(locale).home;
  return (
    <Footer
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
            { href: "/#pricing", label: homeFooter.plans },
          ],
          title: homeFooter.studio,
        },
        {
          links: [
            { href: "/#examples", label: homeFooter.explorePortfolioExamples },
            { href: "/#features", label: homeFooter.exploreStudioFeatures },
            { href: "/#how-it-works", label: homeFooter.exploreHowItWorks },
          ],
          title: homeFooter.explore,
        },
        {
          links: [
            { href: "/#questions", label: homeFooter.commonQuestions },
            {
              external: true,
              href: "https://github.com/yusufyilmz/devhub-showcase",
              label: (
                <>
                  {homeFooter.sourceOnGitHub} <ArrowUpRight aria-hidden="true" size={14} />
                </>
              ),
            },
          ],
          title: homeFooter.resources,
        },
      ]}
    />
  );
}
