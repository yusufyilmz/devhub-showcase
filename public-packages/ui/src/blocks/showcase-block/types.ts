import type { ComponentProps, ReactNode } from "react";

import type { SiteMockupData } from "../../displays/site-mockup";

/** Everything here is serializable, so a server component can pass it to the carousel. */
export type ShowcaseItem = {
  id: string;
  /** Kind of site, shown with the slide number. */
  label: string;
  site: SiteMockupData;
  /** Where the slide leads. Without it the slide only previews. */
  href?: string;
  actionLabel: string;
};

export type ShowcaseLabels = {
  next: string;
  preview: string;
  previous: string;
  showSlide: string;
};

export type ShowcaseBlockProps = Omit<ComponentProps<"section">, "title"> & {
  title: ReactNode;
  headingId: string;
  eyebrow?: ReactNode;
  accent?: ReactNode;
  description?: ReactNode;
  items: readonly ShowcaseItem[];
  labels: ShowcaseLabels;
};
