// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=220-2800
// source=public-packages/ui/src/collections/disclosure-item/DisclosureItem.tsx
// component=DisclosureItem

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const presentation = instance.getEnum("Presentation", {
  chapter: "chapter",
  compact: "compact",
  editorial: "editorial",
  numbered: "numbered",
  reveal: "reveal",
  standalone: "standalone",
});
const expanded = instance.getEnum("State", {
  collapsed: false,
  expanded: true,
  "expanded-focus": true,
  "expanded-hover": true,
  focus: false,
  hover: false,
});

// Code Connect resolves the exposed property names without Figma's internal ID suffixes.
function disclosureContent() {
  switch (presentation) {
    case "chapter":
      return {
        body: instance.getString("Body"),
        number: instance.getString("Number"),
        title: instance.getString("Title"),
      };
    case "numbered":
      return {
        body: instance.getString("Numbered answer"),
        number: instance.getString("Numbered label"),
        title: instance.getString("Numbered question"),
      };
    case "standalone":
      return {
        body: instance.getString("Standalone content"),
        title: instance.getString("Standalone label"),
      };
    case "reveal": {
      const card = instance.findInstance("RevealCard · shared");
      if (card.type === "INSTANCE") {
        return { body: card.getString("Details"), title: card.getString("Heading") };
      }
      break;
    }
  }
  return { body: instance.getString("Content"), title: instance.getString("Heading") };
}

const { title, body, number } = disclosureContent();

export default {
  example: figma.code`<DisclosureItem${renderProp("presentation", presentation)} title={${JSON.stringify(title)}}${number ? figma.code` number={${JSON.stringify(number)}}` : undefined}${expanded ? " defaultOpen" : ""}>{${JSON.stringify(body)}}</DisclosureItem>`,
  id: "mydevstudio-v2-disclosure-item",
  imports: ['import { DisclosureItem } from "@mydevstudio/ui/disclosure-item";'],
  metadata: { nestable: true },
};
