import "./event-detail.css";

import { useId } from "react";

import { safeLink } from "@shared/utils";

import { StudioButton } from "../../../actions/studio-button";
import { Card } from "../../../cards";
import { Separator } from "../../../layout/separator";
import { SectionHeading } from "../../../typography";
import { DetailFact } from "../../detail-fact/DetailFact";

export type EventDetailSectionProps = {
  id?: string;
  title: string;
  eyebrow?: string;
  introduction?: string;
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
    note?: string;
  };
  speakers?: readonly { id: string; name: string; description?: string }[];
  labels: {
    about: string;
    date: string;
    time?: string;
    location: string;
    audience: string;
    registration?: string;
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
  introduction,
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
  const displayTime = [time, timeZone].filter(Boolean).join(" · ");

  return (
    <section
      aria-labelledby={headingId}
      className="event-detail-section grid min-w-0 gap-xl wrap-anywhere"
      data-section-type="event-detail"
      id={id}
    >
      <SectionHeading
        description={introduction}
        eyebrow={eyebrow}
        id={headingId}
        level={2}
        title={title}
      />
      <div className="event-detail-layout">
        <Card className="event-detail-facts" interaction="static" layout="plain">
          <dl className="grid min-w-0 gap-lg">
            <div className="grid gap-1">
              <dt className="text-sm font-medium text-muted-foreground">{labels.date}</dt>
              <dd>
                <time dateTime={dateTime}>{date}</time>
                {displayTime && !labels.time && <p>{displayTime}</p>}
              </dd>
            </div>
            {displayTime && labels.time && <DetailFact label={labels.time} value={displayTime} />}
            <DetailFact label={labels.location} value={location} />
          </dl>
          {venueAddress && <p className="text-muted-foreground">{venueAddress}</p>}
          {registration && (
            <>
              <Separator />
              <h3 className="text-xl font-semibold text-primary">
                {labels.registration && <span className="sr-only">{labels.registration} · </span>}
                {registration.status}
              </h3>
              {registrationAction && safeLink(registrationAction.href) && (
                <StudioButton
                  className="max-w-full whitespace-normal"
                  fullWidth
                  href={registrationAction.href}
                  variant="primary"
                >
                  {registrationAction.label}
                </StudioButton>
              )}
              {registration.note && <p className="text-muted-foreground">{registration.note}</p>}
            </>
          )}
        </Card>
        <div className="event-detail-story">
          <h3 className="text-2xl font-semibold leading-tight">{labels.about}</h3>
          <p className="whitespace-pre-line text-muted-foreground">{description}</p>
          {audience && (
            <>
              <Separator />
              <h3 className="text-xl font-semibold">{labels.audience}</h3>
              <p className="text-muted-foreground">{audience}</p>
            </>
          )}
          {Boolean(speakers?.length) && (
            <>
              <h3 className="text-xl font-semibold">{labels.speakers}</h3>
              <ul>
                {speakers?.map((speaker) => (
                  <li key={speaker.id}>
                    <span>{speaker.name}</span>
                    {speaker.description && <> · {speaker.description}</>}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
