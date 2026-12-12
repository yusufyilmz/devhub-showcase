import "./event-listings.css";

import { useId } from "react";

import { safeLink } from "@shared/utils";

import { SectionHeading } from "../../../typography";

export type EventListingsSectionProps = {
  id?: string;
  title: string;
  eyebrow?: string;
  description?: string;
  emptyLabel: string;
  events: readonly {
    id: string;
    title: string;
    date: string;
    dateTime?: string;
    time?: string;
    location?: string;
    href?: string;
  }[];
};

function eventHref(href?: string) {
  return href && (safeLink(href) || /^\/(?![\\/])/.test(href)) ? href : undefined;
}

export function EventListingsSection({
  description,
  emptyLabel,
  events,
  eyebrow,
  id,
  title,
}: EventListingsSectionProps) {
  const headingId = useId();
  return (
    <section
      aria-labelledby={headingId}
      className="event-listings-section grid min-w-0 gap-lg py-xl wrap-anywhere"
      data-section-type="event-listings"
      id={id}
    >
      <SectionHeading
        description={description}
        eyebrow={eyebrow}
        id={headingId}
        level={2}
        title={title}
      />
      {events.length > 0 ? (
        // biome-ignore lint/a11y/noRedundantRoles: Keep list semantics in Safari when markers are hidden.
        <ul className="event-listings-items" role="list">
          {events.map((event) => {
            const href = eventHref(event.href);
            return (
              <li className="event-listings-row" key={event.id}>
                <time className="font-semibold" dateTime={event.dateTime}>
                  {event.date}
                </time>
                <div className="grid min-w-0 gap-xs">
                  <h3 className="font-semibold">
                    {href ? (
                      <a className="underline underline-offset-4" href={href}>
                        {event.title}
                      </a>
                    ) : (
                      event.title
                    )}
                  </h3>
                  {(event.time || event.location) && (
                    <p className="text-sm text-muted-foreground">
                      {[event.time, event.location].filter(Boolean).join(" · ")}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="text-muted-foreground">{emptyLabel}</p>
      )}
    </section>
  );
}
