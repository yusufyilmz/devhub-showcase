import "./availability-booking.css";

import { useId } from "react";

import { safeLink } from "@shared/utils";

import { StudioButton } from "../../../actions/studio-button";
import { Card } from "../../../cards";
import { SectionHeading } from "../../../typography";

export type AvailabilityBookingSectionProps = {
  id?: string;
  title: string;
  description?: string;
  eyebrow?: string;
  availability: string;
  guidance?: string;
  timeZone?: string;
  services: readonly {
    id: string;
    title: string;
    duration?: string;
    description?: string;
    action?: { href: string; label: string };
  }[];
};

export function AvailabilityBookingSection({
  availability,
  eyebrow,
  guidance,
  description,
  id,
  services,
  timeZone,
  title,
}: AvailabilityBookingSectionProps) {
  const headingId = useId();
  return (
    <section
      aria-labelledby={headingId}
      className="availability-booking-section grid min-w-0 gap-lg py-xl wrap-anywhere"
      data-section-layout="availability-booking"
      data-section-type="calendar-link"
      id={id}
    >
      <SectionHeading
        description={description}
        eyebrow={eyebrow}
        id={headingId}
        level={2}
        title={title}
      />
      <div className="grid gap-xs rounded-lg border border-border bg-muted p-md">
        <p className="font-medium">{availability}</p>
        {timeZone && <p className="text-sm text-muted-foreground">{timeZone}</p>}
      </div>
      {services.length > 0 && (
        // biome-ignore lint/a11y/noRedundantRoles: Keep list semantics in Safari when markers are hidden.
        <ul className="availability-booking-services" role="list">
          {services.map((service) => (
            <Card
              asChild
              className="availability-booking-service"
              interaction="static"
              key={service.id}
              layout="plain"
            >
              <li>
                <h3 className="text-xl font-semibold">{service.title}</h3>
                {service.duration && <p className="text-sm font-medium">{service.duration}</p>}
                {service.description && (
                  <p className="text-muted-foreground">{service.description}</p>
                )}
                {service.action && safeLink(service.action.href) && (
                  <StudioButton
                    className="availability-booking-action w-fit max-w-full whitespace-normal"
                    href={service.action.href}
                    kind="project"
                    variant="primary"
                  >
                    {service.action.label}
                  </StudioButton>
                )}
              </li>
            </Card>
          ))}
        </ul>
      )}
      {guidance && <p className="text-sm text-muted-foreground">{guidance}</p>}
    </section>
  );
}
