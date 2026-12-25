import type { ComponentProps, ReactNode } from "react";

import type { PortfolioPreviewProps } from "../../displays/portfolio-preview";
import type { PortfolioAccentId } from "../variables/portfolio-themes";

export type ThemePreviewBlockProps = Omit<ComponentProps<"section">, "title"> & {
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
  preview: Omit<PortfolioPreviewProps, "controls">;
  /** Small print under the preview. */
  note?: ReactNode;
};
