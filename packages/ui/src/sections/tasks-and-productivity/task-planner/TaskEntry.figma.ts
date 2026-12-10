// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1909-1206
// source=packages/ui/src/sections/tasks-and-productivity/task-planner/DailyTasksSection.tsx
// component=TaskEntry

import figma from "figma";

const instance = figma.selectedInstance;

const mode = instance.getEnum("State", {
  Editing: "edit",
  "Quick add": "add",
  "Save failed": "failed",
});
const label = instance.findText("Field label");
const failure = instance.findText("Save error");
const input = instance.findInstance("Task name");
const submit = instance.findInstance("Submit");
const dismiss = instance.findInstance("Dismiss");
const fieldLabel = label.type === "TEXT" ? label.textContent : "";
const value = input.type === "INSTANCE" ? input.getString("Text") : "";
const submitLabel = submit.type === "INSTANCE" ? submit.getString("Label") : "";
const labels = {
  add: submitLabel,
  cancel: dismiss.type === "INSTANCE" ? dismiss.getString("Label") : "",
  save: submitLabel,
  saveFailed: failure.type === "TEXT" ? failure.textContent : "",
  titleField: fieldLabel,
};
const props = {
  defaultValue: value,
  fieldLabel,
  initialFailed: mode === "failed",
  item: mode === "add" ? undefined : { id: "edited-task", title: value },
};

export default {
  example: figma.code`<TaskEntry {...${JSON.stringify(props)}} labels={{ ...taskLabels, ...${JSON.stringify(labels)} }} onSave={handleSaveTask} onFinish={handleFinishEntry} />`,
  id: "mydevstudio-sections-task-entry",
  imports: ['import { TaskEntry } from "@shared/ui/sections/tasks-and-productivity";'],
  metadata: { nestable: true },
};
