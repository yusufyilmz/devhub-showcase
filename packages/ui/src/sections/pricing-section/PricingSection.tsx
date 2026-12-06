import "../section/sections.css";

import { ItemCollections } from "../../display/collection-view/ItemCollections";
import { PlanCards } from "../plans-section/PlanCards";
import { PlanComparison } from "../plans-section/PlanComparison";
import { presenterStyles, sectionPresentationClassName } from "../styles";
import type { SectionProps } from "../types";

export function PricingSection(props: SectionProps) {
  if (props.section.options?.layout === "pricing-comparison")
    return <PlanComparison {...props} type="pricing" />;
  const { section } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  return (
    <section
      aria-labelledby={`${section.id}-heading`}
      className={sectionPresentationClassName(
        section.composition ?? "pricing",
        "pricing",
        "pricing",
      )}
      data-alignment={section.options?.alignment ?? "left"}
      data-columns={section.options?.columns ?? 3}
      data-section-type="pricing"
      id={section.id}
    >
      <h2 id={`${section.id}-heading`}>{section.title}</h2>
      {section.options?.description && (
        <p className={presenterStyles.element8}>{section.options.description}</p>
      )}
      {section.renderer === "cards" ? (
        <PlanCards language={props.language} section={section} />
      ) : (
        <ItemCollections {...props} />
      )}
    </section>
  );
}
