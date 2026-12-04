import { ArrowUpRight } from "lucide-react";

import { format, getMessages } from "@shared/i18n";

import { Brand, Footer } from "../../navigation";
import type { HomeFooterOptions } from "./types";

export function HomeFooter({ action, createHref, locale = "en" }: HomeFooterOptions) {
  const { homeFooter } = getMessages(locale).home;
  return (
    <Footer
      brand={<Brand />}
      credit={format(homeFooter.credit, { year: new Date().getFullYear() })}
      description={
        createHref ? (
          <>
            {homeFooter.description}{" "}
            <a href={createHref}>
              {homeFooter.createWebsite} <ArrowUpRight aria-hidden="true" size={14} />
            </a>
          </>
        ) : (
          homeFooter.description
        )
      }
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
            { href: "/#examples", label: homeFooter.websiteExamples },
            { href: "/#features", label: homeFooter.exploreStudioFeatures },
            { href: "/#section-library", label: homeFooter.exploreHowItWorks },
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
