export const calendarEn = {
  agendaDetails: {
    activityDetails: "Activity details",
    backToDayAgenda: "Back to day agenda",
    rescheduleDescription:
      "Only this activity moves. The recurring plan stays the same. Reopen completed or skipped items before moving them.",
    rescheduleTitle: "Reschedule this occurrence",
    saveDateTime: "Save date and time",
  },
  agendaItem: {
    completed: "Completed",
    sources: {
      fitness: "Fitness",
      "google-calendar": "Google Calendar",
      "google-tasks": "Google Tasks",
      studio: "Studio",
    },
  },
  calendarGrid: {
    addTaskFor: "Add task for {date}",
    dragMonthHint: "Drag an item to another day to reschedule it.",
    dragWeekHint: "Drag an item to an hour or to the No time row.",
    itemCount: {
      one: "{count} item",
      other: "{count} items",
    },
    month: "Month",
    monthCalendar: "Month calendar",
    navigation: "Calendar navigation",
    next: "Next {unit}",
    noTime: "No time",
    open: "Open",
    previous: "Previous {unit}",
    select: "Select",
    selectedDayItems: "Selected day items",
    showItemsFor: "Show {description} for {date}",
    time: "Time",
    today: "Today",
    units: {
      month: "month",
      week: "week",
    },
    view: "Calendar view",
    week: "Week",
    weekCalendar: "Week calendar",
    weekdays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  },
  dayAgenda: {
    agendaFor: "Agenda for {date}",
    noTimeSet: "No time set",
    nothingScheduled: "Nothing scheduled",
  },
  eventRow: {
    completeTitle: "Complete {title}",
    noTime: "No time",
    skipped: "Skipped",
  },
  inlineTasks: {
    complete: "Toggle {title}",
    edit: "Rename {title}",
    field: "Task name",
    fitness: "Fitness agenda",
    quick: "Quick add",
    retry: "Couldn’t save. Check the task and try again.",
    title: "Studio tasks",
    toggle: "Quick edits",
  },
  scheduleFields: {
    date: "Date",
    time: "Time",
  },
  taskForm: {
    addTask: "Add task",
    cancel: "Cancel",
    completed: "Completed",
    description: "Description",
    saveChanges: "Save changes",
    saving: "Saving…",
    timeOptional: "Time (optional)",
    title: "Title",
  },
};

export type CalendarMessages = typeof calendarEn;
