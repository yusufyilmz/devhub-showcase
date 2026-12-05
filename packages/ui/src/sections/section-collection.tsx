import { CollectionView } from "./collection-view/CollectionView";
import type { SpecialViewOptions } from "./section-presentation-types";

/** Default section view: the authored items rendered as a collection. */
export function SectionCollectionView({ section, language, type }: SpecialViewOptions) {
  return <CollectionView language={language} section={section} type={type} />;
}
