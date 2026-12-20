import { SectionItemsFrame } from "../content/SectionItems";
import type { SectionProps } from "../types";

export function StudiesSection(props: SectionProps) {
  return <SectionItemsFrame {...props} type="studies" />;
}
