import { cn } from "@shared/theme/cn";

import { Card } from "../../cards/card";
import { Typography } from "../../typography/typography";

export type EventListItem = {
  id: string;
  /** Display date in the same time zone as the time. */
  date: string;
  title: string;
  time?: string;
  venue?: string;
};

export type EventListProps = {
  title: string;
  description?: string;
  events: readonly EventListItem[];
  emptyLabel?: string;
  className?: string;
};

/** Read-only, host-ordered event summaries. The host chooses the audience and formats local times. */
export function EventList({
  title,
  description,
  events,
  emptyLabel = "No events",
  className,
}: EventListProps) {
  return (
    <Card
      className={cn("overflow-hidden rounded-lg border-border", className)}
      layout="custom"
      type="elevated"
    >
      <Typography
        as="h2"
        className="bg-muted px-md py-s text-item leading-6 tracking-normal wrap-anywhere"
        variant="h6"
      >
        {title}
      </Typography>
      <div className="p-md text-sm leading-normal wrap-anywhere">
        {description && (
          <Typography as="p" color="muted" variant="small">
            {description}
          </Typography>
        )}
        {events.length ? (
          <ul>
            {events.map(({ id, date, title: eventTitle, time, venue }) => (
              <li className="flex items-center gap-sm border-t border-border px-xs py-sm" key={id}>
                <span className="max-w-1/3 shrink-0 text-item leading-6 font-semibold text-primary">
                  {date}
                </span>
                <div className="min-w-0">
                  <Typography as="p" variant="small" weight="medium">
                    {eventTitle}
                  </Typography>
                  {(time || venue) && (
                    <Typography as="p" color="muted" variant="small">
                      {[time, venue].filter(Boolean).join(" · ")}
                    </Typography>
                  )}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <Typography as="p" className="py-sm" variant="small">
            {emptyLabel}
          </Typography>
        )}
      </div>
    </Card>
  );
}
