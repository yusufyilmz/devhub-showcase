// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=952-19781
// source=packages/ui/src/navigation/skip-link/SkipLink.tsx
// component=SkipLink

import figma from "figma";

const instance = figma.selectedInstance;

export default {
  example: figma.code`<SkipLink>${instance.getString("Label#952:9")}</SkipLink>`,
  id: "mydevstudio-v2-skip-link",
  imports: ['import { SkipLink } from "@shared/ui/skip-link";'],
  metadata: { nestable: true },
};
