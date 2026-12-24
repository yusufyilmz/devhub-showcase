import "./contact-info-section.css";

import { Button } from "../../actions/button";
import { LocationMap } from "../../displays/location-map";
import { SectionFrame } from "../../section/section-frame";
import { SectionHeading } from "../../section/section-heading";
import { safeLink as isWebLink } from "../../utils/safe-link";
import { PreviewEmbed } from "../content/PreviewEmbed";
import type { SectionProps } from "../types";
import { loadingLabels } from "./map-labels";

const locationLabels = {
  en: {
    directions: "Get directions",
    hours: "Opening hours",
    loadMap: "Load map",
    location: "Location & opening hours",
    timezone: "All times are local",
    viewMap: "View map",
  },
  es: {
    directions: "Cómo llegar",
    hours: "Horario",
    loadMap: "Cargar mapa",
    location: "Ubicación y horario",
    timezone: "Todas las horas son locales",
    viewMap: "Ver mapa",
  },
  tr: {
    directions: "Yol tarifi al",
    hours: "Çalışma saatleri",
    loadMap: "Haritayı yükle",
    location: "Konum ve çalışma saatleri",
    timezone: "Tüm saatler yereldir",
    viewMap: "Haritayı göster",
  },
} as const;

type ContactItem = SectionProps["section"]["items"][number];
type ContactOptions = SectionProps["section"]["options"];

function ContactLocation({
  language,
  labels,
  options,
  place,
}: Pick<SectionProps, "language"> & {
  labels: (typeof locationLabels)[keyof typeof locationLabels];
  options: ContactOptions;
  place: ContactItem;
}) {
  const latitude = options?.latitude;
  const longitude = options?.longitude;
  const url = options?.actionUrl;
  const [placeNote] = place.details ?? [];

  return (
    <div className="contact-location-address">
      <h3>{place.title}</h3>
      {place.body && <address>{place.body}</address>}
      {placeNote && <p className="contact-location-note">{placeNote}</p>}
      {latitude !== undefined && longitude !== undefined && (
        <div className="contact-visit-map">
          <PreviewEmbed>
            <LocationMap
              className="[&>div:first-child]:h-[230px]"
              latitude={latitude}
              loadingLabel={loadingLabels[language ?? "en"]}
              loadLabel={labels.loadMap}
              longitude={longitude}
              title={place.value || place.title}
              viewLabel={labels.viewMap}
            />
          </PreviewEmbed>
        </div>
      )}
      {url && isWebLink(url) && (
        <Button className="w-full" href={url} size="sm" variant="outline">
          {labels.directions}
        </Button>
      )}
    </div>
  );
}

export function ContactLocationHours({
  section,
  language,
  timeZoneLabel,
}: SectionProps & { timeZoneLabel?: string }) {
  const [place, ...hours] = section.items;
  const labels = locationLabels[language ?? "en"];
  const hoursNote = place?.details?.[1];
  const timeZone = timeZoneLabel ?? (place?.period ? `${labels.timezone} · ${place.period}` : "");

  return (
    <SectionFrame
      className="contact-visit-section scroll-mt-24"
      context="composed"
      heading={
        <SectionHeading
          description={section.options?.description}
          eyebrow={labels.location}
          id={`${section.id}-heading`}
          level={2}
          title={section.title}
        />
      }
      id={section.id}
      layout="contact-location-hours"
      sectionType="contact-info"
    >
      {place && (
        <div className="contact-location-grid" data-has-hours={hours.length > 0 || undefined}>
          <ContactLocation
            labels={labels}
            language={language}
            options={section.options}
            place={place}
          />
          {hours.length > 0 && (
            <div className="contact-location-hours">
              <h3>{labels.hours}</h3>
              <dl className="contact-hours-list">
                {hours.map(({ body, id, title }) => (
                  <div className="contact-hours-row" key={id}>
                    <dt>{title}</dt>
                    <dd>{body}</dd>
                  </div>
                ))}
              </dl>
              {timeZone && <p className="contact-location-note">{timeZone}</p>}
              {hoursNote && <p className="contact-location-note">{hoursNote}</p>}
            </div>
          )}
        </div>
      )}
    </SectionFrame>
  );
}

type VisitLayout = "contact-visit-booking" | "contact-visit-details";

export function ContactVisitLayout({ layout, section }: SectionProps & { layout: VisitLayout }) {
  return (
    <SectionFrame
      className="contact-visit-section scroll-mt-24"
      context="composed"
      heading={
        <SectionHeading
          description={section.options?.description}
          id={`${section.id}-heading`}
          level={2}
          title={section.title}
        />
      }
      id={section.id}
      layout={layout}
      sectionType="contact-info"
    >
      {section.items.length > 0 && (
        <dl className="contact-visit-items">
          {section.items.map((item) => (
            <div className="contact-visit-item" key={item.id}>
              <dt>{item.title}</dt>
              <dd>
                {isWebLink(item.url) ? <a href={item.url}>{item.body || item.title}</a> : item.body}
                {item.details?.map((note, index) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: Authored notes may have duplicate text.
                  <p className="contact-location-note" key={index}>
                    {note}
                  </p>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </SectionFrame>
  );
}
