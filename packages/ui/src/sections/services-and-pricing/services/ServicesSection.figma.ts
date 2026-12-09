// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=262-6256
// source=packages/ui/src/sections/services-and-pricing/services/ServicesSection.tsx
// component=ServicesSection

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const renderer =
  instance.getEnum("Renderer", {
    Accordion: "accordion",
    Cards: "cards",
    Carousel: "carousel",
    Gallery: "gallery",
    List: "list",
    Tabs: "tabs",
  }) ?? "cards";
const specimen = instance.getEnum("Specimen", {
  "375": "default",
  "375 TR": "turkish",
  "768": "default",
  "768 compact": "compact",
  "1440": "default",
});
const id = `custom-services-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`;
const description = instance.getBoolean("Show description")
  ? instance.getString("Section description")
  : undefined;
const items = instance
  .findLayers(
    (layer) => layer.type === "INSTANCE" && layer.name.startsWith("Linked service item /"),
  )
  .flatMap((layer) =>
    layer.type === "INSTANCE"
      ? [
          {
            body: layer.getString("Body"),
            id: layer.id,
            title: layer.getString("Title"),
            url: "",
          },
        ]
      : [],
  );

if (renderer === "tabs") {
  const inactiveTab = instance.findInstance("Unselected tab");
  if (inactiveTab.type === "INSTANCE") {
    const title = inactiveTab.getString("Label").trim();
    // The inactive panel has no authored body or destination in this specimen.
    if (title) items.push({ body: "", id: inactiveTab.id, title, url: "" });
  }
}

const section = {
  id,
  items,
  options: { description, ...(specimen === "compact" ? { columns: 1 } : {}) },
  renderer,
  sectionType: "services",
  title: instance.getString("Section title"),
  visible: true,
};

// Service item instances do not expose destination URLs.
export default {
  example: figma.code`<Services section={${JSON.stringify(section, null, 2)}}${renderProp("language", specimen === "turkish" ? "tr" : undefined)} />`,
  id: "mydevstudio-services-section",
  imports: ['import { Services } from "@shared/ui/sections/services-and-pricing";'],
  metadata: { nestable: true },
};
