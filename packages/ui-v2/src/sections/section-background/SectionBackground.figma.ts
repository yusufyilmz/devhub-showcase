// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2537-1494
// source=packages/ui-v2/src/sections/section-background/SectionBackground.tsx
// component=SectionBackground

import figma from "figma";

/** Its nested Background layers are mapped by the Background template, so this one only names the section wrapper. */
export default {
  example: figma.code`<SectionBackground />`,
  id: "mydevstudio-v2-section-background",
  imports: ['import { SectionBackground } from "@shared/ui-v2/section-background";'],
  metadata: { nestable: true },
};
