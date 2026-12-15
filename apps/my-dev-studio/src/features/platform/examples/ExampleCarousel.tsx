import type { CSSProperties } from "react";

import { getPortfolioThemeVariables, getPreviewAccent } from "@shared/types";

import { exampleViewProfile, portfolioExamples } from "@/features/platform/examples/data";

import { ExamplePortfolioPreview } from "../../pageforge/portfolios/public/engineer/ExamplePortfolioPreview";
import { PortfolioLayoutView } from "../../pageforge/portfolios/public/published/PortfolioLayoutView";
import { ExampleCarouselClient } from "./ExampleCarouselClient";

export function ExampleCarousel() {
  return (
    <ExampleCarouselClient
      items={portfolioExamples.map((item) => {
        const profile = exampleViewProfile(item);
        const theme = profile.appearance?.theme ?? "studio";
        return {
          ...item,
          preview: (
            <div className="example-preview-viewport">
              <div
                className="example-rendered-preview theme-preview"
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
                  <PortfolioLayoutView profile={profile} username={`p/examples/${item.slug}`} />
                )}
              </div>
            </div>
          ),
        };
      })}
    />
  );
}
