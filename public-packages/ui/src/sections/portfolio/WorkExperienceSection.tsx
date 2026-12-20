import { SectionItemsFrame } from "../content/SectionItems";
import type { SectionProps } from "../types";

export function WorkExperienceSection(props: SectionProps) {
  return <SectionItemsFrame {...props} type="work-experience" />;
}
