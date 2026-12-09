import type { ReactNode } from "react";

import type { RevealCardLabels } from "../../components/reveal-card";
import type { SectionItem } from "../section/types";

export type FAQSectionOptions = {
  description?: ReactNode;
  eyebrow?: ReactNode;
  headingId?: string;
  items: readonly SectionItem[];
  revealLabels?: RevealCardLabels;
  sectionId?: string;
  title: ReactNode;
};
