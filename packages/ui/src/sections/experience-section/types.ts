import type { Language } from "@shared/config";
import type { ExperienceWithCompanyProjectAndSkills } from "@shared/lib/types";

import type { FolderStackDirection } from "../../display/folder-stack";

export type ExperienceDirection = FolderStackDirection;

export type ExperienceProps = {
  experience: ExperienceWithCompanyProjectAndSkills;
  /** Whether this folder is the one currently brought to the front. */
  active?: boolean;
  direction?: ExperienceDirection;
  index?: number;
  total?: number;
  language?: Language;
  onActivate?: () => void;
};

export interface ExperienceListProps {
  direction?: ExperienceDirection;
  experiences: ExperienceWithCompanyProjectAndSkills[];
  language?: Language;
}

export type ExperienceSectionOptions = ExperienceListProps;
