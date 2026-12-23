import { type PortfolioProfile, selectPortfolioContent } from "@internal/types";
import { PortfolioLayout as PortfolioView } from "@mystudio/ui/portfolio-layouts";

import { getPortfolioChrome } from "./chrome/portfolio-chrome";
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
  const chrome = getPortfolioChrome(profile);
  const text = chrome.labels;
  const hasVisibleProjects =
    profile.sectionSettings?.projects?.visible !== false &&
    profile.projects.some((project) => project.public);
  const sectionLinks = [
    ...(hasVisibleProjects ? [{ href: "#work", label: text.work }] : []),
    ...(profile.sectionSettings?.about?.visible !== false
      ? [{ href: "#about", label: text.about }]
      : []),
    { href: "#contact", label: text.contact },
  ];
  return (
    <PortfolioView
      {...chrome}
      cvHref={`/${username}/cv.pdf`}
      homeHref={`/${username}`}
      links={sectionLinks}
      profile={profile}
    >
      <RegisteredSections
        arrange={arrange}
        customSection={customSection}
        profile={canonicalProfile}
        renderers={portfolioRenderers(profile)}
      />
    </PortfolioView>
  );
}
