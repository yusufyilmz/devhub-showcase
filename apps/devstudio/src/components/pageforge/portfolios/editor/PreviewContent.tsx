"use client";
import { type ArrangePortfolioSections, PortfolioLayout } from "@internal/pageforge/portfolio/ui";
import { type PortfolioProfile, projectPublicProfile } from "@internal/types";

import { EngineerPortfolio } from "@/components/pageforge/portfolios/public/engineer/EngineerPortfolio";

export function PreviewContent({
  arrange,
  featured,
  profile,
  username,
}: {
  arrange?: ArrangePortfolioSections;
  featured?: boolean;
  profile: PortfolioProfile;
  username: string;
}) {
  profile = projectPublicProfile(profile, "website");
  if (!profile.portfolioType || profile.portfolioType === "engineer")
    return <EngineerPortfolio arrange={arrange} featured={featured} profile={profile} />;
  return <PortfolioLayout arrange={arrange} profile={profile} username={username || "preview"} />;
}
