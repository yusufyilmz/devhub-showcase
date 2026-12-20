// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2571-3437
// source=public-packages/ui/src/typography/content-text/ContentText.tsx
// component=ContentText
import figma from "figma";

const instance = figma.selectedInstance;
const title = instance.getBoolean("Show title") ? instance.getString("Title") : undefined;
const closing = instance.getBoolean("Show closing") ? instance.getString("Closing") : undefined;
const { renderProp } = figma.helpers.react;
export default {
  example: figma.code`<ContentText${renderProp("title", title)}${renderProp("body", instance.getString("Body"))}${renderProp("closing", closing)} />`,
  id: "mydevstudio-content-text",
  imports: ['import { ContentText } from "@mydevstudio/ui/content-text";'],
  metadata: { nestable: true },
};
