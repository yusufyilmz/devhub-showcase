// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=3152-34675
// source=packages/ui-v2/src/effects/effect-border/EffectBorder.tsx
// component=EffectBorder

import figma from "figma";

const instance = figma.selectedInstance;

/** Figma's start/end frames are two moments of one animation. */
const effect = instance.getEnum("Effect", {
  "Beam end": "beam",
  "Beam start": "beam",
  Gradient: "gradient",
  None: "none",
  Reflective: "reflective",
  "Shine end": "shine",
  "Shine start": "shine",
});

export default {
  example: figma.code`<EffectBorder effect="${effect}" />`,
  id: "effect-border",
  imports: ['import { EffectBorder } from "@shared/ui-v2/effect-border"'],
  metadata: { nestable: true },
};
