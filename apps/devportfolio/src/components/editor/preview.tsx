import { getPortfolioResources } from "@internal/pageforge/portfolio";
import { EngineerPage, PortfolioLayout } from "@internal/pageforge/portfolio/ui";
import {
  type PortfolioProfile,
  projectPublicProfile,
  selectPortfolioContent,
} from "@internal/types";

/** Apply the public website projection before populating either layout or its linked resources. */
export function previewWebsite(draft: PortfolioProfile, username: string, featured: boolean) {
  const projected = projectPublicProfile(draft, "website");
  if (projected.portfolioType && projected.portfolioType !== "engineer")
    return <PortfolioLayout profile={projected} username={username} />;
  const profile = selectPortfolioContent(projected);
  return (
    <EngineerPage
      featured={featured}
      profile={profile}
      resources={getPortfolioResources(profile)}
      sourceProfile={projected}
    />
  );
}
