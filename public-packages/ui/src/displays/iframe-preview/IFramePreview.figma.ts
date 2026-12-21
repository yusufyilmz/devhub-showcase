// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=950-18507
// source=public-packages/ui/src/displays/iframe-preview/IFramePreview.tsx
// component=IFramePreview

import figma from "figma";

const instance = figma.selectedInstance;
const message = instance.getString("Message");

export default {
  example: figma.code`<IFramePreview url="https://example.com" invalidMessage={${JSON.stringify(message)}} />`,
  id: "mystudio-v2-iframe-preview",
  imports: ['import { IFramePreview } from "@mystudio/ui/iframe-preview";'],
};
