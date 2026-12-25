// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1535-6421
// source=public-packages/ui/src/theme/appearance/appearance-options/ControlledAppearanceOptions.tsx
// component=ControlledAppearanceOptions

import figma from "figma";

export default {
  example: figma.code`<ControlledAppearanceOptions mode={mode} values={overrides} onModeChange={setMode} onValueChange={setOverride} />`,
  id: "mystudio-v2-controlled-appearance-options",
  imports: ['import { ControlledAppearanceOptions } from "@mystudio/ui/appearance";'],
};
