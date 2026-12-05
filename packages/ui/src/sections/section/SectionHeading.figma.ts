// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=117-332
// source=packages/ui/src/sections/section/section-heading.tsx
// component=SectionHeading

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const id = `section-heading-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`;
const level = instance.getEnum("level", { "1": 1, "2": 2, "3": 3 }) ?? 2;
const variant =
  instance.getEnum("variant", {
    display: "display",
    "display-lg": "display-lg",
    "display-sm": "display-sm",
    standard: "standard",
  }) ?? "standard";
const title = instance.getString("title");
const eyebrow = instance.getBoolean("Show eyebrow") ? instance.getString("eyebrow") : undefined;
const description = instance.getBoolean("Show description")
  ? instance.getString("description")
  : undefined;

export default {
  example: figma.code`<SectionHeading${renderProp("id", id)}${renderProp("level", level)}${renderProp("variant", variant)}${renderProp("title", title)}${renderProp("eyebrow", eyebrow)}${renderProp("description", description)} />`,
  id: "mydevstudio-section-heading",
  imports: ['import { SectionHeading } from "@shared/ui/sections";'],
  metadata: { nestable: true },
};
