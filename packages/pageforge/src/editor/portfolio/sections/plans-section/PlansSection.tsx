import "./plans-section.css";

import { ItemCollections } from "../content/ItemCollections";
import { CollectionFrame } from "../frame/CollectionFrame";
import type { SectionProps } from "../types";
import { PlanCards } from "./PlanCards";
import { PlanComparison } from "./PlanComparison";

export function PlansSection(props: SectionProps) {
  if (props.section.options?.layout === "pricing-comparison")
    return <PlanComparison {...props} type="plans" />;
  const { section } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  return (
    <CollectionFrame section={section} type="plans">
      {section.renderer === "cards" ? (
        <PlanCards language={props.language} section={section} workshop />
      ) : (
        <ItemCollections {...props} />
      )}
    </CollectionFrame>
  );
}
