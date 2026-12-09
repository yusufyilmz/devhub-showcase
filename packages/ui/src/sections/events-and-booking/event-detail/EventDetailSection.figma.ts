// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2346-1101
// source=packages/ui/src/sections/events-and-booking/event-detail/EventDetailSection.tsx
// component=EventDetailSection

import figma from "figma";

const instance = figma.selectedInstance;
const heading = instance.findInstance("SectionHeading");
const action = instance.findInstance("Register with the organizer");

function fact(name: string) {
  const fact = instance.findInstance(name);
  return {
    label: fact?.type === "INSTANCE" ? fact.getString("Label") : "",
    value: fact?.type === "INSTANCE" ? fact.getString("Value") : "",
  };
}

function layerText(name: string) {
  const layer = instance.findText(name);
  return layer?.type === "TEXT" ? layer.textContent : "";
}

const date = fact("Fact · Date");
const time = fact("Fact · Time");
const location = fact("Fact · Location");
const speakers = instance.getBoolean("Show speakers")
  ? instance
      .getString("Speakers")
      .split("\n")
      .filter(Boolean)
      .map((name, index) => ({
        id: `speaker-${index + 1}`,
        name,
      }))
  : undefined;
const props = {
  audience: instance.getString("Audience"),
  date: date.value,
  description: instance.getString("Event description"),
  eyebrow:
    heading?.type === "INSTANCE" && heading.getBoolean("Show eyebrow")
      ? heading.getString("eyebrow")
      : undefined,
  introduction:
    heading?.type === "INSTANCE" && heading.getBoolean("Show description")
      ? heading.getString("description")
      : undefined,
  labels: {
    about: layerText("About heading"),
    audience: layerText("Who heading"),
    date: date.label,
    location: location.label,
    speakers: layerText("Speakers heading"),
    time: time.label,
  },
  location: location.value,
  speakers,
  time: time.value,
  title: heading?.type === "INSTANCE" ? heading.getString("title") : "",
  venueAddress: instance.getBoolean("Show venue address")
    ? instance.getString("Venue address")
    : undefined,
};

const registration = {
  note: instance.getString("Registration note"),
  status: instance.getString("Registration status"),
};
const actionCode =
  instance.getBoolean("Show registration action") && action?.type === "INSTANCE"
    ? figma.code` action: { href: registrationHref, label: ${JSON.stringify(action.getString("Label"))} },`
    : null;

export default {
  example: figma.code`<EventDetail
  {...${JSON.stringify(props, null, 2)}}
  registration={{
    status: ${JSON.stringify(registration.status)},
    note: ${JSON.stringify(registration.note)},${actionCode}
  }}
/>`,
  id: "mydevstudio-event-detail-section",
  imports: ['import { EventDetail } from "@shared/ui/sections/events-and-booking";'],
  metadata: { nestable: true },
};
