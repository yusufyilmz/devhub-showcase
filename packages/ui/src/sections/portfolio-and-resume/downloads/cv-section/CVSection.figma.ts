// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-5696
// source=packages/ui/src/sections/portfolio-and-resume/downloads/cv-section/CVSection.tsx
// component=CVSection

import figma from "figma";

export default {
  example: figma.code`<CVDownload cvHref="/cv.pdf" cvFileName="cv.pdf" />`,
  id: "mydevstudio-built-in-cv-download-section",
  imports: ['import { CVDownload } from "@shared/ui/sections/portfolio-and-resume";'],
  metadata: { nestable: true },
};
