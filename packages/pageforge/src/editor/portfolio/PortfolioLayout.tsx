import { getPortfolioCopy, type PortfolioProfile, selectPortfolioContent } from "@internal/types";
import { getNameInitials } from "@internal/types/portfolio";
import { Button } from "@mydevstudio/ui/button";
import { SkipLink } from "@mydevstudio/ui/skip-link";

import { HeroSurface } from "./chrome/hero/hero-surface";
import { PortfolioFooter, PortfolioFooterPlatform } from "./chrome/PortfolioFooter";
import { PortfolioHeader } from "./chrome/PortfolioHeader";
import { PortfolioThemeToggle } from "./chrome/PortfolioThemeToggle";
import { portfolioRenderers } from "./portfolio-renderers";
import {
  type ArrangePortfolioSections,
  type PortfolioCustomRenderer,
  RegisteredSections,
} from "./RegisteredSections";

export type { ArrangePortfolioSections };

export function PortfolioLayout({
  arrange,
  customSection,
  profile,
  username,
}: {
  arrange?: ArrangePortfolioSections;
  customSection?: PortfolioCustomRenderer;
  profile: PortfolioProfile;
  username: string;
}) {
  const canonicalProfile = profile;
  profile = selectPortfolioContent(profile);
  const text = getPortfolioCopy(profile.portfolioLanguage);
  const type = profile.portfolioType ?? "minimal";
  const projects =
    profile.sectionSettings?.projects?.visible === false
      ? []
      : profile.projects.filter((project) => project.public);
  const sectionLinks = [
    ...(projects.length > 0 ? [{ href: "#work", label: text.work }] : []),
    ...(profile.sectionSettings?.about?.visible !== false
      ? [{ href: "#about", label: text.about }]
      : []),
    { href: "#contact", label: text.contact },
  ];
  return (
    <div
      className="folio group/folio mx-auto max-w-[1440px] px-14 text-foreground wrap-anywhere max-[900px]:px-7 max-[600px]:px-5 data-[portfolio-type=minimal]:max-w-[880px] [&_a]:text-inherit [&_a]:underline-offset-[5px] [&_a:focus-visible]:outline [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-[5px] [&_a:focus-visible]:outline-primary [&_h1]:mt-0 [&_h1]:mb-[30px] [&_h1]:text-[clamp(54px,7vw,110px)] [&_h1]:leading-[0.98] [&_h1]:font-semibold [&_h1]:tracking-[-0.07em] [&_h1]:wrap-anywhere max-[600px]:[&_h1]:text-[54px] [&_h2]:wrap-anywhere [&_h3]:wrap-anywhere [&_p]:wrap-anywhere [&_h1_span]:text-primary data-[portfolio-type=consultant]:[&_h1]:text-[clamp(42px,5vw,74px)] data-[portfolio-type=minimal]:[&_h1]:font-[Georgia,serif] data-[portfolio-type=minimal]:[&_h1]:text-[clamp(42px,5vw,66px)] data-[portfolio-type=minimal]:[&_h1]:font-normal data-[portfolio-type=minimal]:[&_h1]:tracking-[-0.04em] data-[portfolio-type=creator]:[&_h1]:text-[clamp(52px,7vw,96px)]"
      data-portfolio-type={type}
    >
      <SkipLink href="#main-content">{text.skip}</SkipLink>
      <PortfolioHeader
        actions={
          <PortfolioThemeToggle labels={{ dark: text.switchDark, light: text.switchLight }} />
        }
        brand={
          <a
            className="folio-name mr-auto inline-flex max-[600px]:max-w-[calc(100%-60px)] items-center gap-[0.65rem] text-base font-bold no-underline"
            href={`/${username}`}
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
        links={sectionLinks}
        menuLabel={text.menu}
        navigationLabel={text.sections}
        profile={profile}
        variant="user"
      />
      <main
        className="folio-main group-data-[portfolio-type=consultant]/folio:grid group-data-[portfolio-type=consultant]/folio:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] group-data-[portfolio-type=consultant]/folio:gap-[90px] group-data-[portfolio-type=consultant]/folio:pt-[70px] max-[900px]:group-data-[portfolio-type=consultant]/folio:grid-cols-1 max-[900px]:group-data-[portfolio-type=consultant]/folio:gap-0 max-[900px]:group-data-[portfolio-type=consultant]/folio:pt-0"
        id="main-content"
      >
        <HeroSurface
          labels={{ pause: text.pauseBackground, play: text.playBackground }}
          media={profile.hero}
        >
          <section
            aria-labelledby="folio-title"
            className="folio-intro pt-[100px] pb-[85px] max-[600px]:py-16 group-data-[portfolio-type=consultant]/folio:sticky group-data-[portfolio-type=consultant]/folio:top-9 group-data-[portfolio-type=consultant]/folio:self-start group-data-[portfolio-type=consultant]/folio:p-0 group-data-[portfolio-type=consultant]/folio:pb-[70px] max-[900px]:group-data-[portfolio-type=consultant]/folio:static max-[900px]:group-data-[portfolio-type=consultant]/folio:pt-[70px] group-data-[portfolio-type=minimal]/folio:pt-20 group-data-[portfolio-type=minimal]/folio:pb-[55px] group-data-[portfolio-type=creator]/folio:pt-20 group-data-[portfolio-type=creator]/folio:pb-10"
          >
            <p className="folio-eyebrow mb-5 mt-0 text-[11px] tracking-[0.12em] text-muted-foreground uppercase">
              {profile.location}
            </p>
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
            <div className="folio-actions mt-6 flex flex-wrap items-center gap-6 text-[13px] [&_a]:py-2.5">
              {projects.length > 0 && (
                <Button
                  className="folio-primary rounded-[3px] border border-primary bg-primary px-5 py-3.5 font-[650] text-primary-foreground! no-underline"
                  href="#work"
                  variant="default"
                >
                  {text.exploreWork} <span aria-hidden="true">↗</span>
                </Button>
              )}
              <a href={`/${username}/cv.pdf`}>
                {text.downloadCv} <span aria-hidden="true">↓</span>
              </a>
            </div>
          </section>
        </HeroSurface>
        <div className="folio-story">
          <FolioSections
            arrange={arrange}
            customSection={customSection}
            profile={profile}
            sourceProfile={canonicalProfile}
          />
          <section
            className="folio-section scroll-mt-6 border-t border-border py-14 max-[600px]:py-[38px] group-data-[portfolio-type=consultant]/folio:first:border-t-0 group-data-[portfolio-type=consultant]/folio:first:pt-0 group-data-[portfolio-type=minimal]/folio:py-9 group-data-[portfolio-type=minimal]/folio:[&_h2]:font-[Georgia,serif] group-data-[portfolio-type=minimal]/folio:[&_h2]:text-[28px] group-data-[portfolio-type=minimal]/folio:[&_h2]:tracking-[-0.02em] [&_h2]:mt-0 [&_h2]:mb-[30px] [&_h2]:text-[clamp(27px,3vw,42px)] [&_h2]:leading-[1.15] [&_h2]:font-[550] [&_h2]:tracking-[-0.045em] [&_h3]:mt-0 [&_h3]:mb-3 [&_h3]:text-[19px] [&_h3]:leading-[1.4] [&_h3]:font-semibold [&_p]:mb-[18px] [&_p]:text-[15px] [&_p]:leading-[1.8] [&_p]:text-muted-foreground [&_li]:mb-2 [&_li]:pl-1 [&_li]:text-[15px] [&_li]:leading-[1.8] [&_li]:text-muted-foreground [&_dd]:text-[15px] [&_dd]:leading-[1.8] [&_dd]:text-muted-foreground [&_ul]:mt-[18px] [&_ul]:list-disc [&_ul]:pl-[22px] folio-contact py-[70px]"
            id="contact"
          >
            <p className="folio-eyebrow mb-5 mt-0 text-[11px] tracking-[0.12em] text-muted-foreground uppercase">
              {text.conversation}
            </p>
            <h2>{text.contactHeading}</h2>
            <a
              className="folio-email my-2.5 mt-2.5 mb-5 inline-block max-w-full text-[clamp(20px,3vw,36px)] tracking-[-0.03em] text-primary"
              href={`mailto:${profile.email}`}
            >
              {profile.email}
            </a>
            {profile.phone && <p>{profile.phone}</p>}
            <div className="folio-actions mt-6 flex flex-wrap items-center gap-6 text-[13px] [&_a]:py-2.5">
              {profile.website && <a href={profile.website}>{text.website} ↗</a>}
              {profile.linkedin && <a href={profile.linkedin}>LinkedIn ↗</a>}
              {profile.github && <a href={profile.github}>GitHub ↗</a>}
            </div>
          </section>
        </div>
      </main>
      <PortfolioFooter
        className="bg-transparent"
        contentClassName="w-full"
        explore={sectionLinks}
        platform={
          <PortfolioFooterPlatform locale={profile.portfolioLanguage === "tr" ? "tr" : "en"} />
        }
        profile={profile}
      />
    </div>
  );
}

function FolioSections({
  arrange,
  customSection,
  profile,
  sourceProfile = profile,
}: {
  profile: PortfolioProfile;
  arrange?: ArrangePortfolioSections;
  customSection?: PortfolioCustomRenderer;
  sourceProfile?: PortfolioProfile;
}) {
  return (
    <RegisteredSections
      arrange={arrange}
      customSection={customSection}
      profile={sourceProfile}
      renderers={portfolioRenderers(profile)}
    />
  );
}
