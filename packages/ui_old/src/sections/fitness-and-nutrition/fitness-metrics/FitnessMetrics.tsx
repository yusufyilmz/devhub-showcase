import {
  FitnessDashboardSection,
  type FitnessDashboardSectionProps,
} from "./FitnessDashboardSection";
import { FitnessMetricsSection, type FitnessMetricsSectionProps } from "./FitnessMetricsSection";

export type FitnessMetricsProps =
  | ({ layout: "dashboard" } & FitnessDashboardSectionProps)
  | ({ layout: "summary" } & FitnessMetricsSectionProps);

export function FitnessMetrics(props: FitnessMetricsProps) {
  return props.layout === "dashboard" ? (
    <FitnessDashboardSection {...props} />
  ) : (
    <FitnessMetricsSection {...props} />
  );
}
