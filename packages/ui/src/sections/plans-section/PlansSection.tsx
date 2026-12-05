import "../section/sections.css";

import { SectionCollectionView } from "../collection-view/SectionCollectionView";
import { presenterStyles, sectionPresentationClassName } from "../styles";
import type { SectionProps } from "../types";
import { PlanComparison } from "./PlanComparison";

export function PlansSection(props: SectionProps) {
  if (props.section.options?.layout === "pricing-comparison")
    return <PlanComparison {...props} type="plans" />;
  const { section } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  return (
    <section
      aria-labelledby={`${section.id}-heading`}
      className={sectionPresentationClassName(section.composition ?? "plans", "plans", "pricing")}
      data-alignment={section.options?.alignment ?? "left"}
      data-columns={section.options?.columns ?? 3}
      data-section-type="plans"
      id={section.id}
    >
      <h2 id={`${section.id}-heading`}>{section.title}</h2>
      {section.options?.description && (
        <p className={presenterStyles.element8}>{section.options.description}</p>
      )}
      <SectionCollectionView {...props} type="plans" />
    </section>
  );
}
