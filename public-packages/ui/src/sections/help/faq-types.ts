import type { ComponentProps, ReactNode } from "react";

import type { SectionItem } from "../../section/types";

export type FAQBlockProps = Omit<ComponentProps<"section">, "title"> & {
  title: ReactNode;
  headingId: string;
  eyebrow?: ReactNode;
  description?: ReactNode;
  items: SectionItem[];
  /** `landing` is the marketing-page layout: a split heading beside expandable answers. */
  variant?: "standard" | "landing";
  /** Muted second line of the `landing` heading. */
  accent?: ReactNode;
  layout?: "faq-stacked" | "faq-reversed";
};
