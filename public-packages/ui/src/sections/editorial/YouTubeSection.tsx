import { SectionItemsFrame } from "../content/SectionItems";
import type { SectionProps } from "../types";

export function YouTubeSection(props: SectionProps) {
  return <SectionItemsFrame {...props} type="youtube" video />;
}
