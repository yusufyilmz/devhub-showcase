"use client";
import { type ArrangePortfolioSections, PortfolioLayout } from "@internal/pageforge/portfolio/ui";
import { type PortfolioProfile, projectPublicProfile } from "@internal/types";

import { EngineerPortfolioView } from "@/features/pageforge/portfolios/public/engineer/EngineerPortfolioView";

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
    return (
      <EngineerPortfolioView
        arrange={arrange}
        featured={featured}
        handleSendMessage={async () => {
          throw new Error("Chat is disabled in draft preview");
        }}
        profile={profile}
      />
    );
  return <PortfolioLayout arrange={arrange} profile={profile} username={username || "preview"} />;
}
