// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1336-12322
// source=packages/ui-v2/src/editors/component-customizer/ComponentCustomizer.tsx
// component=ComponentCustomizer

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const viewport = instance.getEnum("Layout", { Compact: "compact", Wide: "wide" });
const nested = instance.getInstanceSwap("Preview Component");
const preview =
  nested?.type === "INSTANCE" && nested.hasCodeConnect()
    ? figma.code` preview={${nested.executeTemplate().example}}`
    : " preview={preview}";
const theme = instance.getBoolean("Show Theme") || instance.getBoolean("Show compact theme select");

export default {
  example: figma.code`<ComponentCustomizer${renderProp("title", instance.getString("Title"))}${renderProp("description", instance.getString("Description"))}${renderProp("viewport", viewport)}${preview}${theme ? " theme={themeControl}" : ""}${instance.getBoolean("Show Props") ? " fields={fields} onFieldChange={setField}" : ""}${instance.getBoolean("Show Code") ? " code={code}" : ""} />`,
  id: "mydevstudio-v2-component-customizer",
  imports: ['import { ComponentCustomizer } from "@shared/ui-v2/component-customizer";'],
};
