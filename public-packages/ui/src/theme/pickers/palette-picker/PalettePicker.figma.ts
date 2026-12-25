// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1336-6430
// source=public-packages/ui/src/theme/pickers/palette-picker/PalettePicker.tsx
// component=PalettePicker

import figma from "figma";

const palette = figma.selectedInstance.getEnum("Options", {
  Accent: "Accent",
  Brand: "Brand palette",
  Companion: "Companion palette",
  "Portfolio demo": "Portfolio colors",
});
const chip = figma.selectedInstance.getEnum("Options", {
  Accent: true,
  Brand: false,
  Companion: false,
  "Portfolio demo": true,
});
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<PalettePicker${renderProp("label", palette)}${chip ? ' variant="chip"' : ""} options={options} value={value} onChange={setValue} />`,
  id: "mystudio-v2-palette-picker",
  imports: ['import { PalettePicker } from "@mystudio/ui/palette-picker";'],
};
