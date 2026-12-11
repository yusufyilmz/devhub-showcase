// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1344-3205
// source=packages/ui-v2/src/editors/editor-workspace/EditorWorkspace.tsx
// component=EditorWorkspace

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const viewport = instance.getEnum("Viewport", {
  Desktop: "desktop",
  Mobile: "mobile",
  Tablet: "tablet",
});
const panel = instance.getEnum("Panel", {
  Edit: "inspector",
  Empty: "outline",
  Preview: "canvas",
  Sections: "outline",
});
const isEmpty = instance.getEnum("Panel", {
  Edit: false,
  Empty: true,
  Preview: false,
  Sections: false,
});
const outline = instance.getInstanceSwap("Section outline");
const recovery = instance.getInstanceSwap("Draft recovery");
const outlineProp =
  outline?.type === "INSTANCE" && outline.hasCodeConnect()
    ? figma.code` outline={${outline.executeTemplate().example}}`
    : " outline={outline}";
const statusProp =
  recovery?.type === "INSTANCE" && recovery.hasCodeConnect()
    ? figma.code` status={${recovery.executeTemplate().example}}`
    : "";

export default {
  example: figma.code`<EditorWorkspace${renderProp("viewport", viewport)}${renderProp("panel", panel)} toolbar={toolbar}${outlineProp} canvas={preview} inspector={inspector}${statusProp}${isEmpty ? " empty={emptyContent}" : ""} onPanelChange={selectPanel} />`,
  id: "mydevstudio-v2-editor-workspace",
  imports: ['import { EditorWorkspace } from "@shared/ui-v2/editor-workspace";'],
};
