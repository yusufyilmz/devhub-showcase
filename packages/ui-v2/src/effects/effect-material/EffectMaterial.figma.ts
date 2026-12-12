// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=3152-34541
// source=packages/ui-v2/src/effects/effect-material/EffectMaterial.tsx
// component=EffectMaterial

import figma from "figma";

const instance = figma.selectedInstance;

const material = instance.getEnum("Material", {
  Frosted: "frosted",
  Glass: "glass",
  Iridescent: "iridescent",
  Metallic: "metallic",
  None: "none",
  Translucent: "translucent",
});

export default {
  example: figma.code`<EffectMaterial material="${material}" />`,
  id: "effect-material",
  imports: ['import { EffectMaterial } from "@shared/ui-v2/effect-material"'],
  metadata: { nestable: true },
};
