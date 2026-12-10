// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1336-6128
// source=packages/ui-v2/src/editors/customizer-group/CustomizerGroup.tsx
// component=CustomizerGroup

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const group = instance.getEnum("Group", {
  Color: "color",
  Font: "font",
  Motion: "motion",
  Size: "size",
  Surface: "surface",
});
const fields = instance.getBoolean("Show select fields");

export default {
  example: figma.code`<CustomizerGroup${renderProp("group", group)}${fields ? " selectFields={selectFields}" : ""}>{choices}</CustomizerGroup>`,
  id: "mydevstudio-v2-customizer-group",
  imports: ['import { CustomizerGroup } from "@shared/ui-v2/customizer-group";'],
};
