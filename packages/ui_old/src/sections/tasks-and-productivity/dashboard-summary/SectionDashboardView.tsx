import type { SpecialViewOptions } from "../../types";
import { DashboardContent } from "./DashboardContent";

/** Dashboard section: metrics and charts from the section items. */
export function SectionDashboardView({ section }: SpecialViewOptions) {
  return <DashboardContent section={section} />;
}
