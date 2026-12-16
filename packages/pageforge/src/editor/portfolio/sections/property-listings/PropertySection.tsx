import { ItemCollections } from "../content/ItemCollections";
import { CollectionFrame } from "../frame/CollectionFrame";
import type { SectionProps } from "../types";

export function PropertySection(props: SectionProps) {
  const { section } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  return (
    <CollectionFrame section={section} type="property">
      <ItemCollections {...props} />
    </CollectionFrame>
  );
}
