import type { ComponentProps } from "react";

import { type ArrangePortfolioSections, PortfolioLayout } from "@shared/pageforge/portfolio/ui";
import { CustomPortfolioSection } from "@shared/ui_old/sections";

export type { ArrangePortfolioSections };

export function PortfolioLayoutView(
  props: Omit<ComponentProps<typeof PortfolioLayout>, "customSection">,
) {
  return <PortfolioLayout {...props} customSection={CustomPortfolioSection} />;
}
