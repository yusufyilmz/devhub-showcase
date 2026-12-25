import "./engineer-page.css";

import { HeroSurface } from "../../../blocks/hero-surface";
import { ScrollButton } from "../../../effects/scroll";
import { Wordmark } from "../../../navigation/brand";
import { getNameInitials } from "../../../utils/initials";
import { PortfolioFooter, PortfolioHeader } from "../chrome";
import type { EngineerLayoutProps } from "./types";

/** Keep the header and footer aligned with the section column. */
const sectionColumn = "mx-auto w-full max-w-[1200px] px-[22px] md:px-10";

export function EngineerLayout({
  actions,
  chat,
  children,
  cta,
  featured,
  labels,
  links,
  ownerLink,
  platform,
  profile,
  scrollSectionIds,
  summary,
}: EngineerLayoutProps) {
  return (
    <>
      <PortfolioHeader
        actions={actions}
        brand={
          <a
            aria-label={profile.name}
            className="brand-mark rounded-sm no-underline! focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            href="#summary"
          >
            <Wordmark
              className="text-[32px] leading-none font-[750] tracking-[-0.12em]"
              initials={getNameInitials(profile.name)}
            />
          </a>
        }
        contentClassName={sectionColumn}
        cta={cta}
        labels={labels}
        links={links}
      />
      {ownerLink}
      <div
        className="portfolio-main [width:100%] [overflow:clip] [&[data-featured]_.section-heading_h2]:[font-weight:650]"
        data-featured={featured || undefined}
        id="main-content"
        tabIndex={-1}
      >
        <HeroSurface
          labels={{ pause: labels.pauseBackground, play: labels.playBackground }}
          media={profile.hero}
        >
          {summary}
        </HeroSurface>
        <div className="portfolio-inner">{children}</div>
      </div>
      {scrollSectionIds?.length ? <ScrollButton sectionIds={scrollSectionIds} /> : null}
      {chat}
      <PortfolioFooter
        contentClassName={sectionColumn}
        labels={labels}
        links={links}
        platform={platform}
        profile={profile}
      />
    </>
  );
}
