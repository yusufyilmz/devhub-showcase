// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1018-6108
// source=packages/ui/src/sections/contact-and-conversion/announcement/AnnouncementTicker.tsx
// component=AnnouncementTicker

import figma from "figma";

const instance = figma.selectedInstance;
const messages = instance
  .findLayers((layer) => layer.type === "TEXT" && layer.name !== "✦")
  .flatMap((layer, index) =>
    layer.type === "TEXT" ? [{ id: `message-${index + 1}`, text: layer.textContent }] : [],
  );

export default {
  example: figma.code`<AnnouncementTicker label="Announcements" messages={${JSON.stringify(messages, null, 2)}} />`,
  id: "mydevstudio-section-announcement",
  imports: ['import { AnnouncementTicker } from "@shared/ui/sections/contact-and-conversion";'],
  metadata: { nestable: true },
};
