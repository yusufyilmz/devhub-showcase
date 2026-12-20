// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1535-15538
// source=public-packages/ui/src/editors/look-picker/LookPicker.tsx
// component=LookPicker

import figma from "figma";

const look = figma.selectedInstance.getEnum("Look", {
  Calm: "calm",
  Fresh: "fresh",
  Mono: "mono",
  Violet: "violet",
  Warm: "warm",
});

export default {
  example: figma.code`<LookPicker${figma.helpers.react.renderProp("value", look)} onChange={setLook} />`,
  id: "mydevstudio-v2-look-picker",
  imports: ['import { LookPicker } from "@mydevstudio/ui/look-picker";'],
};
