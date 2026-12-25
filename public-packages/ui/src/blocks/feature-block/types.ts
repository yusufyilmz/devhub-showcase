import type { ComponentProps, ReactNode } from "react";

import type { PortfolioTheme } from "../../theme/variables/portfolio-themes";

/** A decorative cue that hints at what a feature does. */
export type FeatureVisualProps =
  | { kind: "editor"; sections: readonly string[] }
  | { kind: "document"; label: string }
  | { kind: "themes"; themes: readonly PortfolioTheme[] }
  | { kind: "chips"; items: readonly string[] }
  | { kind: "agenda"; items: readonly string[] }
  | { kind: "address"; label: string; base: string; path: string };

export type FeatureCard = {
  id: string;
  /** Short name shown after the card's number. */
  label: string;
  title: string;
  brief: ReactNode;
  details: ReactNode;
  visual?: ReactNode;
  /** A link under the details. */
  link?: { href: string; label: ReactNode };
};

export type FeatureBlockProps = Omit<ComponentProps<"section">, "title"> & {
  title: ReactNode;
  headingId: string;
  eyebrow?: ReactNode;
  accent?: ReactNode;
  description?: ReactNode;
  cards: readonly FeatureCard[];
};
