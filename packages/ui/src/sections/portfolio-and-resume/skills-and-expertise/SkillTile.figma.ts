// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=344-14198
// source=packages/ui/src/sections/portfolio-and-resume/skills-and-expertise/SkillTile.tsx
// component=SkillTile

import figma from "figma";

const instance = figma.selectedInstance;
const props = {
  body: instance.getString("Body"),
  layout: instance.getEnum("Layout", { Narrow: "narrow", Wide: "wide" }),
  mark: instance.getString("Mark"),
  showMark: instance.getBoolean("Show mark"),
  title: instance.getString("Title"),
};

export default {
  example: figma.code`<SkillTile {...${JSON.stringify(props, null, 2)}} />`,
  id: "mydevstudio-catalog-skill-tile",
  imports: ['import { SkillTile } from "@shared/ui/sections/portfolio-and-resume";'],
  metadata: { nestable: true },
};
