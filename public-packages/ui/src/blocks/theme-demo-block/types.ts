import type { ComponentProps, ReactNode } from "react";

import type { PortfolioDemoProps } from "../../displays/portfolio-demo";
import type { PortfolioAccentId } from "../../theme/variables/portfolio-themes";

export type ThemeDemoBlockProps = Omit<ComponentProps<"section">, "title"> & {
  title: ReactNode;
  headingId: string;
  eyebrow?: ReactNode;
  /** Muted words that finish the title. */
  accent?: ReactNode;
  description?: ReactNode;
  picker: {
    stylesTitle: string;
    stylesHint: string;
    accentLabel: string;
    /** Entries whose `id` is not a portfolio theme are skipped. */
    styles: readonly { id: string; description: string }[];
    accents?: readonly PortfolioAccentId[];
  };
  preview: Omit<PortfolioDemoProps, "controls">;
  /** Small print under the preview. */
  note?: ReactNode;
};
