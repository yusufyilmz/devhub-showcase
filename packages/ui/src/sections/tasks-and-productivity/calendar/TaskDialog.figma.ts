// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=604-7079
// source=packages/ui/src/sections/tasks-and-productivity/calendar/TaskDialog.tsx
// component=TaskDialog

import figma from "figma";

const instance = figma.selectedInstance;

const state = instance.getEnum("state", {
  create: "create",
  edit: "edit",
  error: "error",
  saving: "saving",
});
function text(name: string) {
  const layer = instance.findText(name);
  return layer.type === "TEXT" ? layer.textContent : undefined;
}
function example() {
  if (state === "saving") {
    const props = {
      description: text("Your text is kept."),
      state,
      title: text("Saving…") ?? "",
    };
    return figma.code`<TaskDialog {...${JSON.stringify(props)}} open={open} onOpenChange={setOpen} />`;
  }
  if (state === "error") {
    const alert = instance.findInstance("Shared error feedback");
    const buttons = instance.findLayers(
      (layer) => layer.type === "INSTANCE" && layer.name === "MyDevStudio / Button",
    );
    const props = {
      description: alert.type === "INSTANCE" ? alert.getString("Description") : undefined,
      state,
      title: alert.type === "INSTANCE" ? alert.getString("Title") : "",
    };
    const labels = buttons.flatMap((b) => (b.type === "INSTANCE" ? [b.getString("Label")] : []));
    return figma.code`<TaskDialog {...${JSON.stringify(props)}} open={open} onOpenChange={setOpen} actions={<>{${JSON.stringify(labels)}.map((label, index) => <Button key={index} onClick={() => handleTaskAction(index)}>{label}</Button>)}</>} />`;
  }
  const dialog = instance.findInstance("Shared task dialog");
  const props = {
    description:
      dialog.type === "INSTANCE" && dialog.getBoolean("Show description")
        ? dialog.getString("Description")
        : undefined,
    showCloseButton: dialog.type === "INSTANCE" && dialog.getBoolean("Show close button"),
    state,
    title: dialog.type === "INSTANCE" ? dialog.getString("Title") : "",
  };
  const body =
    dialog.type === "INSTANCE" && dialog.getBoolean("Show body")
      ? dialog.getSlot("Body")
      : undefined;
  const actions = dialog.type === "INSTANCE" ? dialog.getSlot("Actions") : undefined;
  return figma.code`<TaskDialog {...${JSON.stringify(props)}} open={open} onOpenChange={setOpen} actions={<>${actions}</>}>${body}</TaskDialog>`;
}
export default {
  example: example(),
  id: "mydevstudio-sections-calendar-task-dialog",
  imports: [
    'import { TaskDialog } from "@shared/ui/sections/tasks-and-productivity";',
    'import { Button } from "@shared/ui/actions";',
  ],
  metadata: { nestable: true },
};
