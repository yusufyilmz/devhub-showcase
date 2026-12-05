import { DashboardContent } from "./dashboard-section/DashboardContent";
import type { SpecialViewOptions } from "./section-presentation-types";

/** Dashboard section: metrics and charts from the section items. */
export function SectionDashboardView({ section }: SpecialViewOptions) {
  return <DashboardContent section={section} />;
}
