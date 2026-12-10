// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1535-6421
// source=packages/ui-v2/src/effects/appearance-options/AppearanceOptions.tsx
// component=ControlledAppearanceOptions

import figma from "figma";

export default {
  example: figma.code`<ControlledAppearanceOptions mode={mode} values={overrides} onModeChange={setMode} onValueChange={setOverride} />`,
  id: "mydevstudio-v2-controlled-appearance-options",
  imports: ['import { ControlledAppearanceOptions } from "@shared/ui-v2/appearance-options";'],
};
