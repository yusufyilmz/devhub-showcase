// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=421-4919
// source=packages/ui/src/sections/help-and-reference/faq/FAQSection.tsx
// component=FAQSection

import figma from "figma";

const instance = figma.selectedInstance;
const layout = instance.getEnum("Layout", {
  Reversed: "faq-reversed",
  Stacked: "faq-stacked",
  Standard: "",
});
const items = instance
  .findLayers((layer) => layer.type === "INSTANCE" && layer.name === "OPUS / REVIEW / FAQ / Item")
  .flatMap((layer) =>
    layer.type === "INSTANCE"
      ? [
          {
            body: layer.getString("Answer"),
            id: layer.id,
            title: layer.getString("Question"),
            url: "",
          },
        ]
      : [],
  );
const section = {
  id: `custom-faq-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: {
    description: instance.getString("Section description"),
    ...(layout ? { layout } : {}),
  },
  renderer: "accordion",
  sectionType: "faq",
  title: instance.getString("Section title"),
  visible: true,
};

export default {
  example: figma.code`<FAQ section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-faq-section",
  imports: ['import { FAQ } from "@shared/ui/sections/help-and-reference";'],
  metadata: { nestable: true },
};
