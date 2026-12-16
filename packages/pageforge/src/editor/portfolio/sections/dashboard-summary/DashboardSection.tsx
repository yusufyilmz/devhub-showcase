import { CollectionFrame } from "../frame/CollectionFrame";
import type { SectionProps } from "../types";
import { SectionDashboardView } from "./SectionDashboardView";

export function DashboardSection(props: SectionProps) {
  const { section } = props;
  if (!section.visible || (!section.items.length && !section.options?.description)) return null;
  return (
    <CollectionFrame section={section} type="dashboard">
      <SectionDashboardView {...props} type="dashboard" />
    </CollectionFrame>
  );
}
