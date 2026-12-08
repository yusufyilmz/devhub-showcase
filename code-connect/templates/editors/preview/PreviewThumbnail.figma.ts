// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=864-17200
// source=packages/ui/src/editors/preview/Preview.tsx
// component=PreviewThumbnail

import figma from "figma";

const instance = figma.selectedInstance;
const kind = instance.getEnum("kind", { app: "app", page: "page", template: "template" });
const { renderProp } = figma.helpers.react;
const props = figma.code`${renderProp("kind", kind)}`;

export default {
  example: figma.code`<PreviewThumbnail${props} />`,
  id: "mydevstudio-preview-thumbnail",
  imports: ['import { PreviewThumbnail } from "@shared/ui/editors";'],
};
