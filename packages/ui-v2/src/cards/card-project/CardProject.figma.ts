// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2661-8612
// source=packages/ui-v2/src/cards/card-project/CardProject.tsx
// component=CardProject

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const media = instance.getEnum("Media", {
  carousel: "carousel",
  none: "none",
  single: "single",
});

export default {
  example: figma.code`<CardProject${renderProp("media", media)}${renderProp("showDescription", instance.getBoolean("Show description"))}${renderProp("showTeam", instance.getBoolean("Show team"))}${renderProp("showCaseStudy", instance.getBoolean("Show case study"))}${renderProp("showProjectLink", instance.getBoolean("Show project link"))} title=${instance.getString("Title")} description=${instance.getString("Description")} images={[]} />`,
  id: "mydevstudio-v2-card-project",
  imports: ['import { CardProject } from "@shared/ui-v2/card-project";'],
  metadata: { nestable: true },
};
