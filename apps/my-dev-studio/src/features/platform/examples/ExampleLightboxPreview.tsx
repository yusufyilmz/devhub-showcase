import "./examples.css";

import type { CSSProperties } from "react";

import { PortfolioLayout } from "@internal/pageforge/portfolio/ui";
import { getPortfolioThemeVariables, getPreviewAccent } from "@internal/types";

import {
  examplePath,
  exampleViewProfile,
  type PortfolioExample,
} from "@/features/platform/examples/data";

import { ExamplePortfolioPreview } from "../../pageforge/portfolios/public/engineer/ExamplePortfolioPreview";

export default function ExampleLightboxPreview({ item }: { item: PortfolioExample }) {
  const profile = exampleViewProfile(item);
  const theme = profile.appearance?.theme ?? "studio";
  return (
    <div className="example-preview-viewport">
      <div
        className="example-rendered-preview theme-preview [&_:where(.folio,.portfolio-inner)]:px-md"
        data-mode={profile.appearance?.defaultTheme}
        data-portfolio-theme={theme}
        style={
          {
            ...getPortfolioThemeVariables(theme),
            ...getPreviewAccent(profile.appearance?.accent ?? "cyan"),
          } as CSSProperties
        }
      >
        {profile.portfolioType === "engineer" ? (
          <ExamplePortfolioPreview profile={profile} />
        ) : (
          <PortfolioLayout profile={profile} username={examplePath(item.slug).slice(1)} />
        )}
      </div>
    </div>
  );
}
