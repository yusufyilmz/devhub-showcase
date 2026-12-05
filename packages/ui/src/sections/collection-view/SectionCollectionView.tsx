import type { SpecialViewOptions } from "../types";
import { CollectionView } from "./CollectionView";

/** Default section view: the authored items rendered as a collection. */
export function SectionCollectionView({ section, language, type }: SpecialViewOptions) {
  return <CollectionView language={language} section={section} type={type} />;
}
