// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1336-24180
// source=public-packages/ui/src/layout/editor-toolbar/EditorToolbar.tsx
// component=EditorToolbar

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const size = instance.getEnum("Size", { Compact: "compact", Wide: "wide" });
const status = instance.getEnum("Status", {
  Draft: "draft",
  Failed: "failed",
  Saved: "saved",
  Saving: "saving",
  Stale: "stale",
  Unsaved: "unsaved",
});
const pageName = instance.getString("Page name") ?? "Olive Kitchen";
const pageControls =
  instance.getBoolean("Show pages") === false
    ? figma.code` showPages={false}`
    : figma.code` onHome={openHome} onMenu={openMenu} onAddPage={addPage}`;
const preview =
  instance.getBoolean("Show preview action") === false
    ? undefined
    : figma.code` onPreview={openPreview}`;

export default {
  example: figma.code`<EditorToolbar${renderProp("size", size)}${renderProp("status", status)}${renderProp("pageName", pageName)}${pageControls}${preview} onSave={savePage} />`,
  id: "mydevstudio-v2-editor-toolbar",
  imports: ['import { EditorToolbar } from "@mydevstudio/ui/editor-toolbar";'],
};
