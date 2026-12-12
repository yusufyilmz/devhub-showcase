// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=220-2800
// source=packages/ui/src/collections/disclosure-item/DisclosureItem.tsx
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
const title = instance.getString(
  presentation === "chapter"
    ? "Title#3437:0"
    : presentation === "standalone"
      ? "Standalone label#3440:0"
      : presentation === "numbered"
        ? "Numbered question#3368:43"
        : "Heading#220:0",
);
const body = instance.getString(
  presentation === "chapter"
    ? "Body#3437:1"
    : presentation === "standalone"
      ? "Standalone content#3440:28"
      : presentation === "numbered"
        ? "Numbered answer#3368:48"
        : "Content#220:3",
);
const number =
  presentation === "numbered"
    ? instance.getString("Numbered label#3368:38")
    : presentation === "chapter"
      ? instance.getString("Number#2968:0")
      : undefined;
export default {
  example: figma.code`<DisclosureItem${renderProp("presentation", presentation)}${renderProp("title", title)}${renderProp("number", number)}${expanded ? " defaultOpen" : ""}>{${JSON.stringify(body)}}</DisclosureItem>`,
  id: "mydevstudio-v2-disclosure-item",
  imports: ['import { DisclosureItem } from "@shared/ui/disclosure-item";'],
  metadata: { nestable: true },
};
