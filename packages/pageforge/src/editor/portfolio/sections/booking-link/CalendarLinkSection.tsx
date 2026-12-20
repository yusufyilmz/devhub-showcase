import "./calendar-link-section.css";

import { ArrowUpRight } from "lucide-react";

import { getSocialWork } from "@internal/types";
import { Card } from "@mydevstudio/ui/card";

import { isWebLink } from "../../is-web-link";
import { ItemCollections } from "../content/ItemCollections";
import { ItemContent } from "../content/ItemContent";
import { presenterStyles, sectionPresentationClassName } from "../styles";
import type { SectionProps } from "../types";

export function CalendarLinkSection(props: SectionProps) {
  const { language, section } = props;
  const { description } = section.options ?? {};
  if (!section.visible || (!section.items.length && !description)) return null;
  const [item] = section.items;
  const booking =
    section.renderer === "cards" &&
    section.items.length === 1 &&
    item &&
    isWebLink(item.url) &&
    !getSocialWork(item.url)
      ? item
      : undefined;
  return (
    <section
      aria-labelledby={`${section.id}-heading`}
      className={sectionPresentationClassName(
        section.composition ?? "calendar-link",
        "calendar-link",
        "links",
      )}
      data-alignment={section.options?.alignment ?? "left"}
      data-columns={section.options?.columns ?? 3}
      data-section-type="calendar-link"
      id={section.id}
    >
      <h2 id={`${section.id}-heading`}>{section.title}</h2>
      {booking ? (
        <div className="calendar-booking-panel">
          <Card className="calendar-booking-card" interaction="static" layout="plain">
            {description && <p className="calendar-booking-duration">{description}</p>}
            <div className="calendar-booking-details">
              <ItemContent hideLink item={booking} language={language} />
            </div>
            <a className="calendar-booking-action" href={booking.url}>
              {booking.title}
              <ArrowUpRight aria-hidden="true" size={18} />
            </a>
          </Card>
        </div>
      ) : (
        <>
          {description && <p className={presenterStyles.description}>{description}</p>}
          <ItemCollections {...props} />
        </>
      )}
    </section>
  );
}
