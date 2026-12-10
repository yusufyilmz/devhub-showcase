// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=248-5673
// source=packages/ui-v2/src/layout/resizable/Resizable.tsx
// component=Resizable

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const orientation = instance.getEnum("orientation", {
  horizontal: "horizontal",
  vertical: "vertical",
});
const split = instance.getEnum("split", { default: "default", resized: "resized" });

export default {
  example: figma.code`<Resizable${renderProp("orientation", orientation)}${renderProp("split", split)} handleLabel="Resize navigation" first={<Navigation />} second={<Preview />} />`,
  id: "mydevstudio-v2-resizable",
  imports: ['import { Resizable } from "@shared/ui-v2/resizable";'],
  metadata: { nestable: true },
};
