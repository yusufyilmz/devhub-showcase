import { Button } from "../../../actions/button";
import { HeroSurface } from "../../../blocks/hero-surface";
import { SkipLink } from "../../../navigation/skip-link";
import { getNameInitials } from "../../../utils/initials";
import { PortfolioFooter, PortfolioHeader } from "../chrome";
import { layoutStyles } from "./styles";
import type { PortfolioLayoutProps } from "./types";

/** The host supplies the public profile and already selected sections in their saved order. */
export function PortfolioLayout({
  actions,
  children,
  cvHref,
  homeHref,
  labels: text,
  links,
  platform,
  profile,
}: PortfolioLayoutProps) {
  const type = profile.portfolioType ?? "minimal";
  return (
    <div
      className="folio group/folio mx-auto max-w-[1440px] px-14 text-foreground wrap-anywhere max-[900px]:px-7 max-[600px]:px-5 data-[portfolio-type=minimal]:max-w-[880px] [&_a]:text-inherit [&_a]:underline-offset-[5px] [&_a:focus-visible]:outline [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-[5px] [&_a:focus-visible]:outline-primary [&_h1]:mt-0 [&_h1]:mb-[30px] [&_h1]:text-[clamp(54px,7vw,110px)] [&_h1]:leading-[0.98] [&_h1]:font-semibold [&_h1]:tracking-[-0.07em] [&_h1]:wrap-anywhere max-[600px]:[&_h1]:text-[54px] [&_h2]:wrap-anywhere [&_h3]:wrap-anywhere [&_p]:wrap-anywhere [&_h1_span]:text-primary data-[portfolio-type=consultant]:[&_h1]:text-[clamp(42px,5vw,74px)] data-[portfolio-type=minimal]:[&_h1]:font-[Georgia,serif] data-[portfolio-type=minimal]:[&_h1]:text-[clamp(42px,5vw,66px)] data-[portfolio-type=minimal]:[&_h1]:font-normal data-[portfolio-type=minimal]:[&_h1]:tracking-[-0.04em] data-[portfolio-type=creator]:[&_h1]:text-[clamp(52px,7vw,96px)]"
      data-portfolio-type={type}
    >
      <SkipLink href="#main-content">{text.skip}</SkipLink>
      <PortfolioHeader
        actions={actions}
        brand={
          <a
            className="folio-name mr-auto inline-flex max-[600px]:max-w-[calc(100%-60px)] items-center gap-[0.65rem] text-base font-bold no-underline"
            href={homeHref}
          >
            <span
              aria-hidden="true"
              className="folio-monogram inline-flex size-9 shrink-0 items-center justify-center rounded-[0.65rem] border border-current text-[0.85rem] text-primary"
            >
              {getNameInitials(profile.name)}
            </span>
            {profile.name}
          </a>
        }
        contentClassName="w-full"
        labels={text}
        links={links}
      />
      <div
        className="folio-main group-data-[portfolio-type=consultant]/folio:grid group-data-[portfolio-type=consultant]/folio:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] group-data-[portfolio-type=consultant]/folio:gap-[90px] group-data-[portfolio-type=consultant]/folio:pt-[70px] max-[900px]:group-data-[portfolio-type=consultant]/folio:grid-cols-1 max-[900px]:group-data-[portfolio-type=consultant]/folio:gap-0 max-[900px]:group-data-[portfolio-type=consultant]/folio:pt-0"
        id="main-content"
        tabIndex={-1}
      >
        <HeroSurface
          labels={{ pause: text.pauseBackground, play: text.playBackground }}
          media={profile.hero}
        >
          <section
            aria-labelledby="folio-title"
            className="folio-intro pt-[100px] pb-[85px] max-[600px]:py-16 group-data-[portfolio-type=consultant]/folio:sticky group-data-[portfolio-type=consultant]/folio:top-9 group-data-[portfolio-type=consultant]/folio:self-start group-data-[portfolio-type=consultant]/folio:p-0 group-data-[portfolio-type=consultant]/folio:pb-[70px] max-[900px]:group-data-[portfolio-type=consultant]/folio:static max-[900px]:group-data-[portfolio-type=consultant]/folio:pt-[70px] group-data-[portfolio-type=minimal]/folio:pt-20 group-data-[portfolio-type=minimal]/folio:pb-[55px] group-data-[portfolio-type=creator]/folio:pt-20 group-data-[portfolio-type=creator]/folio:pb-10"
          >
            <p className={layoutStyles.eyebrow}>{profile.location}</p>
            <h1 id="folio-title">
              {profile.name}
              <span aria-hidden="true">.</span>
            </h1>
            <p className="folio-role mb-7 max-w-[800px] text-[clamp(22px,3vw,38px)] leading-[1.2] tracking-[-0.03em] group-data-[portfolio-type=consultant]/folio:text-[26px] group-data-[portfolio-type=minimal]/folio:text-[23px] group-data-[portfolio-type=trainer]/folio:text-[clamp(22px,3vw,34px)]">
              {profile.title}
            </p>
            <p className="folio-summary mb-[30px] max-w-[720px] text-[17px] leading-[1.8] text-muted-foreground group-data-[portfolio-type=consultant]/folio:text-[15px]">
              {profile.summary}
            </p>
            <div className={layoutStyles.actions}>
              {links.some(({ href }) => href === "#work") && (
                <Button
                  className="folio-primary rounded-[3px] border border-primary bg-primary px-5 py-3.5 font-[650] text-primary-foreground! no-underline"
                  href="#work"
                  variant="default"
                >
                  {text.exploreWork} <span aria-hidden="true">↗</span>
                </Button>
              )}
              <a href={cvHref}>
                {text.downloadCv} <span aria-hidden="true">↓</span>
              </a>
            </div>
          </section>
        </HeroSurface>
        <div className="folio-story">
          {children}
          <section className={`${layoutStyles.section} folio-contact py-[70px]`} id="contact">
            <p className={layoutStyles.eyebrow}>{text.conversation}</p>
            <h2>{text.contactHeading}</h2>
            <a
              className="folio-email my-2.5 mt-2.5 mb-5 inline-block max-w-full text-[clamp(20px,3vw,36px)] tracking-[-0.03em] text-primary"
              href={`mailto:${profile.email}`}
            >
              {profile.email}
            </a>
            {profile.phone && <p>{profile.phone}</p>}
            <div className={layoutStyles.actions}>
              {profile.website && <a href={profile.website}>{text.website} ↗</a>}
              {profile.linkedin && <a href={profile.linkedin}>LinkedIn ↗</a>}
              {profile.github && <a href={profile.github}>GitHub ↗</a>}
            </div>
          </section>
        </div>
      </div>
      <PortfolioFooter
        className="bg-transparent"
        contentClassName="w-full"
        labels={text}
        links={links}
        platform={platform}
        profile={profile}
      />
    </div>
  );
}
