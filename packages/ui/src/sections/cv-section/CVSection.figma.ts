// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-5696
// source=packages/ui/src/sections/cv-section/CVSection.tsx
// component=CVSection

import figma from "figma";

export default {
  example: figma.code`<CVSection cvHref="/cv.pdf" cvFileName="cv.pdf" />`,
  id: "mydevstudio-built-in-cv-download-section",
  imports: ['import { CVSection } from "@shared/ui/sections";'],
  metadata: { nestable: true },
};
