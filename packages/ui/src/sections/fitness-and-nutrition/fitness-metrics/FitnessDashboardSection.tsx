"use client";

import { Droplet, Utensils } from "lucide-react";

import { Button } from "../../../actions/button";
import { Card } from "../../../cards";
import { Progress } from "../../../core/progress";
import { SectionContentFrame } from "../../section/section-content-frame";

export interface FitnessDashboardSectionProps {
  description?: string;
  eyebrow?: string;
  hydration: {
    label: string;
    ratio: number;
    value: string;
    goal: string;
    logLabel: string;
    onLog: () => void;
  };
  meal: {
    label: string;
    time: string;
    name: string;
    detail: string;
    openLabel: string;
    onOpen: () => void;
  };
  progress: { label: string; percent: number; summary: string; note?: string };
  title: string;
}

export function FitnessDashboardSection({
  title,
  description,
  eyebrow,
  hydration,
  meal,
  progress,
}: FitnessDashboardSectionProps) {
  const percent = Number.isFinite(progress.percent)
    ? Math.min(100, Math.max(progress.percent, 0))
    : 0;
  const waterPercent = Number.isFinite(hydration.ratio)
    ? Math.min(1, Math.max(hydration.ratio, 0)) * 100
    : 0;

  return (
    <SectionContentFrame
      description={description}
      eyebrow={eyebrow}
      layout="dashboard"
      sectionType="fitness-metrics"
      title={title}
    >
      <div className="grid min-w-0 items-start gap-sm @min-[46rem]:grid-cols-3">
        <Card
          className="grid min-w-0 gap-xs p-md"
          interaction="static"
          layout="plain"
          variant="outline"
        >
          <div className="flex items-baseline justify-between gap-xs">
            <h3 className="text-sm text-muted-foreground">{progress.label}</h3>
            <p className="text-xl font-semibold">{percent}%</p>
          </div>
          <Progress aria-label={progress.label} value={percent} />
          <p className="text-sm text-muted-foreground">{progress.summary}</p>
          {progress.note && <p className="text-xs text-muted-foreground">{progress.note}</p>}
        </Card>
        <Card
          className="grid min-w-0 gap-xs p-md"
          interaction="static"
          layout="plain"
          variant="outline"
        >
          <h3 className="flex items-center gap-xs text-sm text-muted-foreground">
            <Droplet aria-hidden="true" className="size-4 text-primary" />
            {hydration.label}
          </h3>
          <p>
            <strong>{hydration.value}</strong>{" "}
            <span className="text-sm text-muted-foreground">{hydration.goal}</span>
          </p>
          <Progress
            aria-label={hydration.label}
            aria-valuetext={`${hydration.value} ${hydration.goal}`}
            value={waterPercent}
          />
          <Button onClick={hydration.onLog} size="sm" type="button">
            {hydration.logLabel}
          </Button>
        </Card>
        <Card
          className="grid min-w-0 gap-xs p-md"
          interaction="static"
          layout="plain"
          variant="outline"
        >
          <div className="flex items-baseline justify-between gap-xs text-sm text-muted-foreground">
            <h3 className="flex items-center gap-xs">
              <Utensils aria-hidden="true" className="size-4 text-primary" />
              {meal.label}
            </h3>
            <p className="font-mono">{meal.time}</p>
          </div>
          <p className="font-semibold">{meal.name}</p>
          <p className="text-sm text-muted-foreground">{meal.detail}</p>
          <Button
            className="justify-self-start"
            onClick={meal.onOpen}
            size="sm"
            type="button"
            variant="outline"
          >
            {meal.openLabel}
          </Button>
        </Card>
      </div>
    </SectionContentFrame>
  );
}
