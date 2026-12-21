// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=952-19781
// source=public-packages/ui/src/navigation/skip-link/SkipLink.tsx
// component=SkipLink

import figma from "figma";

const instance = figma.selectedInstance;

export default {
  example: figma.code`<SkipLink>${instance.getString("Label")}</SkipLink>`,
  id: "mystudio-v2-skip-link",
  imports: ['import { SkipLink } from "@mystudio/ui/skip-link";'],
  metadata: { nestable: true },
};
