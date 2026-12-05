import "../section/sections.css";

import { SectionCollectionView } from "../collection-view/SectionCollectionView";
import { presenterStyles, sectionPresentationClassName } from "../styles";
import type { SectionProps } from "../types";
import { ServicesEditorial } from "./ServicesEditorial";

export function ServicesSection(props: SectionProps) {
  const { section } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  if (section.options?.layout === "services-editorial") return <ServicesEditorial {...props} />;
  return (
    <section
      aria-labelledby={`${section.id}-heading`}
      className={sectionPresentationClassName(
        section.composition ?? "services",
        "services",
        "cards",
      )}
      data-alignment={section.options?.alignment ?? "left"}
      data-columns={section.options?.columns ?? 3}
      data-section-type="services"
      id={section.id}
    >
      <h2 id={`${section.id}-heading`}>{section.title}</h2>
      {section.options?.description && (
        <p className={presenterStyles.element8}>{section.options.description}</p>
      )}
      <SectionCollectionView {...props} type="services" />
    </section>
  );
}
