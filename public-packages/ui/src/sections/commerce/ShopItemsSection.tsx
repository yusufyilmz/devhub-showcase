import { CollectionFrame } from "../CollectionFrame";
import { SectionItems } from "../content/SectionItems";
import type { SectionProps } from "../types";

export function ShopItemsSection(props: SectionProps) {
  const { section } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  return (
    <CollectionFrame section={section} type="shop-items" view="shop">
      <SectionItems {...props} />
    </CollectionFrame>
  );
}
