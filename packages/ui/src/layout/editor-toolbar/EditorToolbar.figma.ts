// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1336-24180
// source=packages/ui/src/layout/editor-toolbar/EditorToolbar.tsx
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
const pageName = instance.getString("Page name#1336:131") ?? "Olive Kitchen";
const pageControls =
  instance.getBoolean("Show pages#1336:139") === false
    ? figma.code` showPages={false}`
    : figma.code` onHome={openHome} onMenu={openMenu} onAddPage={addPage}`;
const preview =
  instance.getBoolean("Show preview action#2827:0") === false
    ? undefined
    : figma.code` onPreview={openPreview}`;

export default {
  example: figma.code`<EditorToolbar${renderProp("size", size)}${renderProp("status", status)}${renderProp("pageName", pageName)}${pageControls}${preview} onSave={savePage} />`,
  id: "mydevstudio-v2-editor-toolbar",
  imports: ['import { EditorToolbar } from "@shared/ui/editor-toolbar";'],
};
