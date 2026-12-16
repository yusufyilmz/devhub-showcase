import { ItemCollections } from "../content/ItemCollections";
import { CollectionFrame } from "../frame/CollectionFrame";
import { PlanCards } from "../plans-section/PlanCards";
import { PlanComparison } from "../plans-section/PlanComparison";
import type { SectionProps } from "../types";

export function PricingSection(props: SectionProps) {
  if (props.section.options?.layout === "pricing-comparison")
    return <PlanComparison {...props} type="pricing" />;
  const { section } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  return (
    <CollectionFrame section={section} type="pricing">
      {section.renderer === "cards" ? (
        <PlanCards language={props.language} section={section} />
      ) : (
        <ItemCollections {...props} />
      )}
    </CollectionFrame>
  );
}
