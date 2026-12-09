"use client";

import { cn } from "cn";

import { Button } from "../../../actions/button";
import { SectionContentFrame } from "../../section/section-content-frame";

export interface TrainingWeekSelectorProps {
  days: readonly {
    id: string;
    date: number;
    label: string;
    shortLabel: string;
    activity?: string;
    summary?: string;
    today?: boolean;
  }[];
  onSelect: (id: string) => void;
  selectedId: string;
  title: string;
}

export function TrainingWeekSelector({
  title,
  days,
  selectedId,
  onSelect,
}: TrainingWeekSelectorProps) {
  const selected = days.find((day) => day.id === selectedId);
  const titleText = selected?.label ?? title;
  const activityText = selected?.summary ?? selected?.activity;

  return (
    <SectionContentFrame
      description={activityText}
      eyebrow={selected && title}
      layout="day-selector"
      sectionType="training-week-selector"
      title={titleText}
    >
      <p className="sr-only" role="status">
        {titleText} {activityText}
      </p>
      <ul className="m-0 grid min-w-0 list-none grid-cols-[repeat(7,minmax(0,1fr))] gap-1 p-0 @min-[40rem]:gap-sm">
        {days.map(({ activity, date, id, label, shortLabel, today }) => {
          const active = id === selectedId;
          return (
            <li className="min-w-0" key={id}>
              <Button
                aria-current={today ? "date" : undefined}
                aria-label={activity ? `${label}, ${activity}` : label}
                aria-pressed={active}
                className={cn(
                  "h-full min-h-12 w-full min-w-0 flex-col items-center justify-start gap-0 border border-border px-0 py-xs text-start pointer-coarse:min-w-0 @min-[40rem]:min-h-24 @min-[40rem]:items-start @min-[40rem]:gap-1 @min-[40rem]:px-sm",
                  active && "border-primary",
                )}
                onClick={() => onSelect(id)}
                type="button"
                variant={active ? "default" : "outline"}
              >
                <span className="text-[0.625rem] font-normal @min-[40rem]:text-xs">
                  {shortLabel}
                </span>
                <span className="text-sm leading-none @min-[40rem]:text-2xl">{date}</span>
                {activity && (
                  <span className="hidden max-w-full whitespace-normal text-xs @min-[40rem]:block">
                    {activity}
                  </span>
                )}
              </Button>
            </li>
          );
        })}
      </ul>
    </SectionContentFrame>
  );
}
