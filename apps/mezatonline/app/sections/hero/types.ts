import type { ReactNode } from "react";

import type { PageAction } from "../shared/page-action";

export type HeroSectionOptions = {
  action: PageAction;
  backgroundImage?: string;
  description?: ReactNode;
  eyebrow?: ReactNode;
  footer?: ReactNode;
  headingId?: string;
  notes?: ReactNode;
  sectionId?: string;
  secondaryHref?: string | null;
  secondaryLabel?: ReactNode;
  title: ReactNode;
  visual?: ReactNode;
};
