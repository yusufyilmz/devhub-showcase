// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=952-19797
// source=packages/ui-v2/src/navigation/section-navigator/SectionNavigator.tsx
// component=SectionNavigator

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("state", {
  default: "default",
  preview: "preview",
});

export default {
  example: figma.code`<SectionNavigator${renderProp("state", state)} title=${instance.getString("Title")} description=${instance.getString("Description")}>{/* SectionNavigatorItem list */}</SectionNavigator>`,
  id: "mydevstudio-v2-section-navigator",
  imports: ['import { SectionNavigator } from "@shared/ui-v2/section-navigator";'],
  metadata: { nestable: true },
};
