import "./weekly-planner-section.css";

import { useId } from "react";

import type { CalendarItem } from "@shared/types";

import { SectionHeading } from "../../../typography";

type WeeklyPlannerItem = Pick<CalendarItem, "completed" | "id" | "time" | "title"> & {
  overdue?: boolean;
};

export type WeeklyPlannerSectionProps = {
  currentDate?: string;
  days: readonly {
    date: string;
    label: string;
    items: readonly WeeklyPlannerItem[];
  }[];
  description?: string;
  eyebrow?: string;
  labels?: { done?: string; empty?: string; overdue?: string };
  layout?: "overview" | "agenda";
  title: string;
};

function WeeklyPlannerTask({
  item,
  labels,
}: {
  item: WeeklyPlannerItem;
  labels: WeeklyPlannerSectionProps["labels"];
}) {
  const overdue = item.overdue && !item.completed;
  const status = item.completed
    ? (labels?.done ?? "Done")
    : overdue
      ? (labels?.overdue ?? "Overdue")
      : undefined;
  return (
    <li data-completed={item.completed || undefined}>
      <span className="weekly-planner-item-title">{item.title}</span>
      {(item.time || status) && (
        <span className="weekly-planner-item-meta" data-overdue={overdue || undefined}>
          {item.time && <time dateTime={item.time}>{item.time}</time>}
          {item.time && status && <span aria-hidden="true"> · </span>}
          {status}
        </span>
      )}
    </li>
  );
}

export function WeeklyPlannerSection({
  currentDate,
  days,
  description,
  eyebrow,
  labels,
  layout = "overview",
  title,
}: WeeklyPlannerSectionProps) {
  const headingId = useId();
  return (
    <section aria-labelledby={headingId} className="weekly-planner" data-layout={layout}>
      <div className="weekly-planner-content">
        <SectionHeading
          description={description}
          eyebrow={eyebrow}
          id={headingId}
          level={2}
          title={title}
        />
        <div className="weekly-planner-days">
          {days.map((day) => (
            <section
              aria-labelledby={`${headingId}-${day.date}`}
              className="weekly-planner-day"
              data-current={day.date === currentDate || undefined}
              key={day.date}
            >
              <h3 id={`${headingId}-${day.date}`}>
                <time
                  aria-current={day.date === currentDate ? "date" : undefined}
                  dateTime={day.date}
                >
                  {day.label}
                </time>
              </h3>
              {day.items.length > 0 ? (
                // biome-ignore lint/a11y/noRedundantRoles: Safari drops list semantics when list-style is none.
                <ul role="list">
                  {day.items.map((item) => (
                    <WeeklyPlannerTask item={item} key={item.id} labels={labels} />
                  ))}
                </ul>
              ) : (
                <p className="weekly-planner-empty">{labels?.empty ?? "No tasks planned"}</p>
              )}
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
