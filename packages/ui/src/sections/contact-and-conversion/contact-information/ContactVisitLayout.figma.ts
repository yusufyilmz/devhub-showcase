// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1022-9289
// source=packages/ui/src/sections/contact-and-conversion/contact-information/ContactVisitLayout.tsx
// component=ContactVisitLayout

import figma from "figma";

const instance = figma.selectedInstance;
const layout =
  instance.getEnum("Layout", {
    "Visit and booking": "contact-visit-booking",
    "Visit details": "contact-visit-details",
  }) ?? "contact-visit-booking";
const viewport = instance.getEnum("Viewport", { "375": "phone", "1440": "wide" });
const booking = layout === "contact-visit-booking";
const heading = instance.findInstance("MyDevStudio / SectionHeading");

function text(name: string) {
  const layer = instance.findText(name);
  return layer?.type === "TEXT" ? layer.textContent : name;
}

function details(label: string, value: string) {
  if (viewport === "phone") {
    const row = text(`${label} · ${value}`);
    const divider = row.indexOf(" · ");
    if (divider >= 0) return { body: row.slice(divider + 3), title: row.slice(0, divider) };
  }
  return { body: text(value), title: text(label.toUpperCase()) };
}

const items = booking
  ? [
      {
        body: text("Tuesday to Sunday, 12:00 – 22:00"),
        details: [text("Closed Monday")],
        id: "hours",
        title: text("Hours"),
        url: "",
      },
      {
        body: text("12 Example Street, Old Town"),
        details: [text("Two minutes from the market")],
        id: "address",
        title: text("Find us"),
        url: "",
      },
      {
        body: text("Opens your own reservation service"),
        details: [text("Sample destination. Nothing is booked here.")],
        id: "booking",
        title: text("Book"),
        url: "https://example.com/reservations",
      },
    ]
  : [
      { id: "hours", ...details("Hours", "Tuesday to Sunday, 12:00–22:00"), url: "" },
      { id: "address", ...details("Find us", "12 Example Street, Old Town"), url: "" },
      {
        id: "dietary",
        ...details(
          viewport === "phone" ? "Dietary notes" : "Dietary needs",
          "Tell the team about allergies before ordering.",
        ),
        url: "",
      },
    ];

const section = {
  id: `custom-contact-visit-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: { layout },
  renderer: "list",
  sectionType: "contact-info",
  title:
    (heading?.type === "INSTANCE" && heading.getString("title")) ||
    (booking ? "Come in" : "Planning your visit"),
  visible: true,
};

export default {
  example: figma.code`<ContactVisitLayout layout=${JSON.stringify(layout)} section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-contact-info-layouts",
  imports: ['import { ContactVisitLayout } from "@shared/ui/sections/contact-and-conversion";'],
  metadata: { nestable: true },
};
