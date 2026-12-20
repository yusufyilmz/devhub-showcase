import type { DailyTasksProps } from "./DailyTasks";
import type { RemindersProps } from "./Reminders";

export const planner: DailyTasksProps = {
  eyebrow: "Monday, 14 December",
  items: [
    {
      completed: false,
      id: "agenda",
      source: "Studio workshop",
      time: "09:00",
      title: "Draft agenda",
    },
    { completed: true, id: "room", time: "11:00", title: "Book the library room" },
    {
      completed: "indeterminate",
      id: "notes",
      status: "In progress",
      title: "Review interview notes",
    },
  ],
  labels: {
    add: "Add task",
    cancel: "Cancel",
    complete: (title) => `Complete ${title}`,
    edit: (title) => `Edit ${title}`,
    quickAddPlaceholder: "What needs doing?",
    save: "Save",
    saveFailed: "Task could not be saved. Try again.",
    titleField: "Task title",
  },
  title: "Today's tasks",
};

export const schedule: RemindersProps = {
  description: "Choose when to get a reminder for each task.",
  labels: {
    enabled: (title) => `Enable ${title}`,
    name: "Reminder title",
    recurrence: "Repeat",
    saveFailed: "Reminders could not be saved. Try again.",
    time: "Time",
  },
  recurrenceOptions: [
    { label: "Weekdays", value: "weekdays" },
    { label: "Every day", value: "daily" },
  ],
  reminders: [
    { enabled: true, id: "review", recurrence: "weekdays", time: "09:00", title: "Review tasks" },
    { enabled: false, id: "mail", recurrence: "daily", time: "15:00", title: "Check mail" },
  ],
  saveLabel: "Save reminders",
  scheduleLabel: "Schedule · Europe/Madrid",
  title: "Reminders",
};
