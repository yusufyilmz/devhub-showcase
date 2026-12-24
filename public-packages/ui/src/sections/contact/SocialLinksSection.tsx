import { CollectionFrame } from "../CollectionFrame";
import { SectionItems } from "../content/SectionItems";
import type { SectionProps } from "../types";

export function SocialLinksSection(props: SectionProps) {
  const { section } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  return (
    <CollectionFrame section={section} type="social-links" view="links">
      <SectionItems {...props} />
    </CollectionFrame>
  );
}
