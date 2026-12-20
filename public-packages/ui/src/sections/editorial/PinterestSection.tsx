import { SectionItemsFrame } from "../content/SectionItems";
import type { SectionProps } from "../types";

export function PinterestSection(props: SectionProps) {
  return <SectionItemsFrame {...props} type="pinterest" />;
}
