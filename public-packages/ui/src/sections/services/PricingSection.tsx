import { SectionItems } from "../content/SectionItems";
import { CollectionFrame } from "../core/CollectionFrame";
import type { SectionProps } from "../types";
import { PlanCards } from "./PlanCards";
import { PlanComparison } from "./PlanComparison";

export function PricingSection(props: SectionProps) {
  if (props.section.options?.layout === "pricing-comparison")
    return <PlanComparison {...props} type="pricing" />;
  const { section } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  return (
    <CollectionFrame section={section} type="pricing" view="pricing">
      {section.renderer === "cards" ? (
        <PlanCards language={props.language} section={section} />
      ) : (
        <SectionItems {...props} />
      )}
    </CollectionFrame>
  );
}
