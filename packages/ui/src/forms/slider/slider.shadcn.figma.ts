// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=13-2119
// source=packages/ui/src/forms/slider/slider.tsx
// component=Slider

import figma from "figma";

export default {
  example: figma.code`<Slider aria-label="Value" defaultValue={[50]} max={100} step={1} />`,
  id: "shadcn-foundation-slider",
  imports: ['import { Slider } from "@shared/ui/core/slider";'],
  metadata: { nestable: true },
};
