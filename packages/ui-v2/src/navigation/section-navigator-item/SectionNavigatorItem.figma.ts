// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=952-19788
// source=packages/ui-v2/src/navigation/section-navigator-item/SectionNavigatorItem.tsx
// component=SectionNavigatorItem

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("state", {
  active: "active",
  default: "default",
  focus: "focus",
  preview: "preview",
});

export default {
  example: figma.code`<SectionNavigatorItem${renderProp("state", state)} href="#section">${instance.getString("Label")}</SectionNavigatorItem>`,
  id: "mydevstudio-v2-section-navigator-item",
  imports: ['import { SectionNavigatorItem } from "@shared/ui-v2/section-navigator-item";'],
  metadata: { nestable: true },
};
