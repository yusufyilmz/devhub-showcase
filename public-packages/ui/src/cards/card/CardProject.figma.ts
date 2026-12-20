// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2661-8612
// source=public-packages/ui/src/cards/card/CardProject.tsx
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
  example: figma.code`<CardProject${renderProp("media", media)}${renderProp("showDescription", instance.getBoolean("Show description"))}${renderProp("showTeam", instance.getBoolean("Show team"))}${renderProp("showCaseStudy", instance.getBoolean("Show case study"))}${renderProp("showProjectLink", instance.getBoolean("Show project link"))}${renderProp("title", instance.getString("Title"))}${renderProp("description", instance.getString("Description"))} images={[]} />`,
  id: "mydevstudio-v2-card-project",
  imports: ['import { CardProject } from "@mydevstudio/ui/card-project";'],
  metadata: { nestable: true },
};
