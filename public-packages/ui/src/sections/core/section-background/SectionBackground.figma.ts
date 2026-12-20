// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2537-1494
// source=public-packages/ui/src/sections/core/section-background/SectionBackground.tsx
// component=SectionBackground

import figma from "figma";

/** Its nested Background layers are mapped by the Background template, so this one only names the section wrapper. */
export default {
  example: figma.code`<SectionBackground />`,
  id: "mydevstudio-v2-section-background",
  imports: ['import { SectionBackground } from "@mydevstudio/ui/section-background";'],
  metadata: { nestable: true },
};
