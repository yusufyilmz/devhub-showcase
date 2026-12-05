import "../section/sections.css";

import { presenterStyles, sectionPresentationClassName } from "../styles";
import type { SectionProps } from "../types";
import { SectionMapView } from "./SectionMapView";

export function MapSection(props: SectionProps) {
  const { section } = props;
  if (!section.visible) return null;
  return (
    <section
      aria-labelledby={`${section.id}-heading`}
      className={sectionPresentationClassName(section.composition ?? "map", "map", "map")}
      data-alignment={section.options?.alignment ?? "left"}
      data-columns={section.options?.columns ?? 3}
      data-section-type="map"
      id={section.id}
    >
      <h2 id={`${section.id}-heading`}>{section.title}</h2>
      {section.options?.description && (
        <p className={presenterStyles.element8}>{section.options.description}</p>
      )}
      <SectionMapView {...props} type="map" />
    </section>
  );
}
