// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1020-4405
// source=packages/ui/src/sections/tasks-and-productivity/reminders/RemindersSection.tsx
// component=Reminders

import figma from "figma";

const instance = figma.selectedInstance;
const heading = instance.findInstance("Section heading");
const headingProps = {
  description:
    heading.type === "INSTANCE" && heading.getBoolean("Show description")
      ? heading.getString("description")
      : "",
  eyebrow:
    heading.type === "INSTANCE" && heading.getBoolean("Show eyebrow")
      ? heading.getString("eyebrow")
      : "",
  title: heading.type === "INSTANCE" ? heading.getString("title") : "",
};
const switches = instance.findLayers(
  (layer) => layer.type === "INSTANCE" && layer.name === "MyDevStudio / Switch",
);
const button = instance.findInstance("MyDevStudio / Button");
const reminders = [1, 2, 3].map((n, i) => {
  const control = switches[i];
  return {
    enabled:
      control?.type === "INSTANCE" && control.getEnum("state", { off: false, on: true }) === true,
    id: `reminder-${n}`,
    recurrence: instance.getString(`Reminder ${n} Repeat`),
    time: instance.getString(`Reminder ${n} Time`),
    title: instance.getString(`Reminder ${n} Title`),
  };
});
const options = Array.from(new Set(reminders.map((reminder) => reminder.recurrence))).map(
  (value) => ({ label: value, value }),
);
const props = {
  ...headingProps,
  recurrenceOptions: options,
  reminders,
  saveLabel: button.type === "INSTANCE" ? button.getString("Label") : "",
  scheduleLabel: instance.getString("Schedule label"),
};

export default {
  example: figma.code`<Reminders {...${JSON.stringify(props, null, 2)}} labels={reminderLabels} onChange={handleReminderChange} onSave={handleSaveReminders} />`,
  id: "mydevstudio-sections-reminders",
  imports: ['import { Reminders } from "@shared/ui/sections/tasks-and-productivity";'],
  metadata: { nestable: true },
};
