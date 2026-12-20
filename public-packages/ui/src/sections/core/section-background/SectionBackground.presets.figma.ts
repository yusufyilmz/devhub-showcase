// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=3199-5556
// source=public-packages/ui/src/sections/core/section-background/SectionBackground.tsx
// component=SectionBackground

import figma from "figma";

const instance = figma.selectedInstance;

const preset = instance.getEnum("Preset", {
  Aurora: "aurora",
  Editorial: "editorial",
  Grid: "grid",
  Mesh: "mesh",
  Spotlight: "spotlight",
  Transparent: "transparent",
});
export default {
  example: figma.code`<SectionBackground preset="${preset}"/>`,
  id: "mydevstudio-v2-section-background-presets",
  imports: ['import { SectionBackground } from "@mydevstudio/ui/section-background";'],
};
