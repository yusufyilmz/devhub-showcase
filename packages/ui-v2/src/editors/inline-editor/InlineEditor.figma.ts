// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1344-2852
// source=packages/ui-v2/src/editors/inline-editor/InlineEditor.tsx
// component=InlineEditor

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("State", {
  Editing: "editing",
  "Read only": "read-only",
  Selected: "selected",
});

export default {
  example: figma.code`<InlineEditor label={fieldLabel}${renderProp("value", instance.getString("Current text"))}${renderProp("state", state)} onEdit={startEditing} onDraftChange={setDraft} onSave={save} onCancel={cancel} />`,
  id: "mydevstudio-v2-inline-editor",
  imports: ['import { InlineEditor } from "@shared/ui-v2/inline-editor";'],
};
