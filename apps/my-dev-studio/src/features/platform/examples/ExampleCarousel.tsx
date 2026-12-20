import type { CSSProperties } from "react";

import { PortfolioLayout } from "@internal/pageforge/portfolio/ui";
import { getPortfolioThemeVariables, getPreviewAccent } from "@internal/types";

import {
  examplePath,
  exampleViewProfile,
  portfolioExamples,
} from "@/features/platform/examples/data";

import { ExamplePortfolioPreview } from "../../pageforge/portfolios/public/engineer/ExamplePortfolioPreview";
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
          ),
        };
      })}
    />
  );
}
