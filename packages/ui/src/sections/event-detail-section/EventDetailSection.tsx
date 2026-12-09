import "./event-detail.css";

import { useId } from "react";

import { safeLink } from "@shared/utils";

import { StudioButton } from "../../actions/studio-button";
import { Card } from "../../cards";
import { Separator } from "../../layout/separator";
import { SectionHeading } from "../../typography";

export type EventDetailSectionProps = {
  id?: string;
  title: string;
  eyebrow?: string;
  description: string;
  date: string;
  dateTime?: string;
  time?: string;
  timeZone?: string;
  location: string;
  venueAddress?: string;
  audience?: string;
  registration?: {
    status: string;
    action?: { href: string; label: string };
  };
  speakers?: readonly { id: string; name: string; description?: string }[];
  labels: {
    about: string;
    date: string;
    location: string;
    audience: string;
    registration: string;
    speakers: string;
  };
};

export function EventDetailSection({
  audience,
  date,
  dateTime,
  description,
  eyebrow,
  id,
  labels,
  location,
  registration,
  speakers,
  time,
  timeZone,
  title,
  venueAddress,
}: EventDetailSectionProps) {
  const headingId = useId();
  const registrationAction = registration?.action;
  return (
    <section
      aria-labelledby={headingId}
      className="event-detail-section grid min-w-0 gap-lg py-xl wrap-anywhere"
      data-section-type="event-detail"
      id={id}
    >
      <SectionHeading eyebrow={eyebrow} id={headingId} level={2} title={title} />
      <div className="event-detail-layout">
        <Card className="event-detail-facts" interaction="static" layout="plain">
          <dl className="grid min-w-0 gap-md">
            <div className="grid gap-xs">
              <dt className="font-semibold">{labels.date}</dt>
              <dd className="text-muted-foreground">
                <time dateTime={dateTime}>{date}</time>
                {(time || timeZone) && <p>{[time, timeZone].filter(Boolean).join(" · ")}</p>}
              </dd>
            </div>
            <div className="grid gap-xs">
              <dt className="font-semibold">{labels.location}</dt>
              <dd className="text-muted-foreground">
                {location}
                {venueAddress && <p>{venueAddress}</p>}
              </dd>
            </div>
            {audience && (
              <div className="grid gap-xs">
                <dt className="font-semibold">{labels.audience}</dt>
                <dd className="text-muted-foreground">{audience}</dd>
              </div>
            )}
          </dl>
          {registration && (
            <div className="grid gap-sm">
              <Separator />
              <h3 className="font-semibold">{labels.registration}</h3>
              <p className="text-muted-foreground">{registration.status}</p>
              {registrationAction && safeLink(registrationAction.href) && (
                <StudioButton
                  className="w-fit max-w-full whitespace-normal"
                  href={registrationAction.href}
                  kind="project"
                  variant="primary"
                >
                  {registrationAction.label}
                </StudioButton>
              )}
            </div>
          )}
        </Card>
        <div className="event-detail-story">
          <div className="grid gap-sm">
            <h3 className="text-xl font-semibold">{labels.about}</h3>
            <p className="whitespace-pre-line text-muted-foreground">{description}</p>
          </div>
          {Boolean(speakers?.length) && (
            <div className="grid gap-sm">
              <Separator />
              <h3 className="text-xl font-semibold">{labels.speakers}</h3>
              <ul className="grid gap-sm">
                {speakers?.map((speaker) => (
                  <li className="grid gap-xs" key={speaker.id}>
                    <strong>{speaker.name}</strong>
                    {speaker.description && (
                      <p className="text-muted-foreground">{speaker.description}</p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
