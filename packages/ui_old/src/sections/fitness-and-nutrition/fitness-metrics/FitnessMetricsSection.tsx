import { Card } from "../../../cards";
import { Progress } from "../../../core/progress";
import { SectionContentFrame } from "../../section/section-content-frame";

export interface FitnessMetricsSectionProps {
  description?: string;
  eyebrow?: string;
  metrics: readonly {
    id: string;
    label: string;
    current: number;
    goal: number;
    value: string;
    summary: string;
  }[];
  nextSession?: { label: string; time: string };
  title: string;
}

export function FitnessMetricsSection({
  title,
  description,
  eyebrow,
  metrics,
  nextSession,
}: FitnessMetricsSectionProps) {
  return (
    <SectionContentFrame
      description={description}
      eyebrow={eyebrow}
      layout="summary"
      sectionType="fitness-metrics"
      title={title}
    >
      <div className="grid min-w-0 items-start gap-sm @min-[40rem]:grid-flow-col @min-[40rem]:auto-cols-fr">
        {nextSession && (
          <Card
            className="grid min-w-0 gap-xs p-md"
            interaction="static"
            layout="plain"
            variant="outline"
          >
            <h3 className="text-sm font-medium text-muted-foreground">{nextSession.label}</h3>
            <p className="text-3xl font-semibold text-primary">{nextSession.time}</p>
          </Card>
        )}
        {metrics.map((metric) => (
          <Card
            className="grid min-w-0 gap-sm p-md"
            interaction="static"
            key={metric.id}
            layout="plain"
            variant="outline"
          >
            <h3 className="text-sm font-medium text-muted-foreground">{metric.label}</h3>
            <p className="text-3xl font-semibold">{metric.value}</p>
            {Number.isFinite(metric.goal) && metric.goal > 0 && (
              <Progress
                aria-label={metric.label}
                aria-valuetext={metric.summary}
                max={metric.goal}
                value={
                  Number.isFinite(metric.current)
                    ? Math.max(0, Math.min(metric.current, metric.goal))
                    : 0
                }
              />
            )}
          </Card>
        ))}
      </div>
    </SectionContentFrame>
  );
}
