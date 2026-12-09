// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2346-870
// source=packages/ui/src/sections/events-and-booking/booking-link/AvailabilityBookingSection.tsx
// component=AvailabilityBookingSection

import figma from "figma";

const node = figma.selectedInstance;
const heading = node.findInstance("SectionHeading");
const props = {
  availability: node.getString("Availability"),
  description:
    heading.type === "INSTANCE" && heading.getBoolean("Show description")
      ? heading.getString("description")
      : undefined,
  eyebrow:
    heading.type === "INSTANCE" && heading.getBoolean("Show eyebrow")
      ? heading.getString("eyebrow")
      : undefined,
  guidance: node.getString("Booking guidance"),
  timeZone: node.getString("Availability note"),
  title: heading.type === "INSTANCE" ? heading.getString("title") : "",
};
const services = ["Introduction", "Project consultation"].flatMap((name, index) => {
  const service = node.findInstance(name);
  if (service.type !== "INSTANCE") return [];
  const action = service.findInstance("Choose a time");
  const row = {
    description: service.getString("Description"),
    duration: service.getString("Duration"),
    id: `service-${index + 1}`,
    title: service.getString("Service title"),
  };
  const actionCode =
    service.getBoolean("Show booking action") && action.type === "INSTANCE"
      ? `, action: { href: (bookingUrls[${index}] ?? ""), label: ${JSON.stringify(action.getString("Label"))} }`
      : "";
  return [`{ ...${JSON.stringify(row)}${actionCode} }`];
});

export default {
  example: figma.code`<AvailabilityAndBooking {...${JSON.stringify(props, null, 2)}} services={[${services.join(",\n")}]} />`,
  id: "mydevstudio-catalog-2346-870",
  imports: ['import { AvailabilityAndBooking } from "@shared/ui/sections/events-and-booking";'],
  metadata: { nestable: true },
};
