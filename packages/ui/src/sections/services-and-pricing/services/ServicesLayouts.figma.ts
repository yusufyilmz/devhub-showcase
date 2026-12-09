// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1022-8241
// source=packages/ui/src/sections/services-and-pricing/services/ServicesSection.tsx
// component=ServicesSection

import figma from "figma";

const instance = figma.selectedInstance;
const layout = instance.getEnum("Layout", {
  "Numbered editorial": "services-editorial",
  Packages: "services-packages",
  "Service index": "services-index",
});
function text(name: string) {
  const layer = instance.findText(name);
  return layer.type === "TEXT" ? layer.textContent : name;
}
const header = instance.findInstance("SectionHeading");
const data =
  layout === "services-index"
    ? [
        ["Arches, tables and arms", "Seasonal stems, collected the next morning.", "Flowers"],
        [
          "Linen, candles and place cards",
          "Set before the first guest, cleared after the last.",
          "Tables",
        ],
        ["One lead on the day", "Run sheet and supplier contact.", "Timing"],
        ["From venue search to last dance", "By proposal.", "Planning"],
      ]
    : layout === "services-packages"
      ? [
          [
            "The day",
            "Coordination only",
            "",
            "from €600",
            "Run sheet Supplier contact One lead on site",
          ],
          [
            "The table",
            "Dinner, styled",
            "",
            "from €1,400",
            "Flowers and linen Candles and place cards Set up and clear",
          ],
          [
            "The whole thing",
            "Planning to last dance",
            "",
            "by proposal",
            "Venue search Styling Two leads on site",
          ],
        ]
      : [
          ["Identity", "Naming, visual language and guidelines."],
          ["Digital", "Websites and product surfaces."],
          ["Direction", "Campaigns and art direction."],
        ];
const section = {
  id: "services-" + instance.id,
  items: data.map(([title, body, period, value, details], i) => ({
    body: text(body),
    details: details ? text(details).split("\n") : undefined,
    id: "service-" + (i + 1),
    period: period ? text(period) : undefined,
    title: text(title),
    url: "",
    value: value ? text(value) : undefined,
  })),
  options: {
    description:
      layout === "services-index" &&
      header.type === "INSTANCE" &&
      header.getBoolean("Show description")
        ? header.getString("description")
        : undefined,
    layout,
  },
  renderer: "cards",
  sectionType: "services",
  title:
    layout === "services-index" && header.type === "INSTANCE"
      ? header.getString("title")
      : text(layout === "services-packages" ? "Three ways to hand it over" : "What we do."),
  visible: true,
};

export default {
  example: figma.code`<ServicesLayouts section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-sections-services-layouts",
  imports: ['import { ServicesLayouts } from "@shared/ui/sections/services-and-pricing";'],
  metadata: { nestable: true },
};
