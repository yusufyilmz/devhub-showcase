"use client";
import { type PortfolioProfile, projectPublicProfile } from "@shared/types";

import { EngineerPortfolioView } from "@/features/pageforge/portfolios/public/engineer/EngineerPortfolioView";
import {
  type ArrangePortfolioSections,
  PortfolioLayoutView,
} from "@/features/pageforge/portfolios/public/published/PortfolioLayoutView";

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
  return (
    <PortfolioLayoutView arrange={arrange} profile={profile} username={username || "preview"} />
  );
}
