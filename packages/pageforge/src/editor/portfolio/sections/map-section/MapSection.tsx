import { CollectionFrame } from "../frame/CollectionFrame";
import type { SectionProps } from "../types";
import { SectionMapView } from "./SectionMapView";

export function MapSection(props: SectionProps) {
  const { section } = props;
  if (!section.visible) return null;
  return (
    <CollectionFrame section={section} type="map">
      <SectionMapView {...props} type="map" />
    </CollectionFrame>
  );
}
