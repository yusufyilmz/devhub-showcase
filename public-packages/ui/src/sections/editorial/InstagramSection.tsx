import { SectionItemsFrame } from "../content/SectionItems";
import type { SectionProps } from "../types";

export function InstagramSection(props: SectionProps) {
  return <SectionItemsFrame {...props} type="instagram" />;
}
