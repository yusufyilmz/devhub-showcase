// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2571-3347
// source=public-packages/ui/src/sections/core/section-footer/SectionFooter.tsx
// component=SectionFooter

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const layout = instance.getEnum("Layout", { Inline: "inline", Stacked: "stacked" });
const showDivider = instance.getBoolean("Show divider");
const supportingText = instance.getBoolean("Show supporting text")
  ? instance.getString("Supporting text")
  : undefined;
const actions = instance.getBoolean("Show actions")
  ? figma.code` actions={<>{/* Footer actions */}</>}`
  : undefined;

export default {
  example: figma.code`<SectionFooter${renderProp("layout", layout)}${renderProp("showDivider", showDivider)}${renderProp("supportingText", supportingText)}${actions} />`,
  id: "mydevstudio-v2-section-footer",
  imports: ['import { SectionFooter } from "@mydevstudio/ui/section-footer";'],
  metadata: { nestable: true },
};
