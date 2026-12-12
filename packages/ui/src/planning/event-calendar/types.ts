export type EventCalendarView = "day" | "month" | "week";

export type CalendarEvent = {
  id: string;
  /** ISO date, yyyy-mm-dd. */
  date: string;
  title: string;
  /** Start hour, 0–23. Events without it sit in the "Anytime" row. */
  hour?: number;
  /** End hour, for events longer than one hour. */
  endHour?: number;
  /** Display time, such as "09:00". */
  time?: string;
  description?: string;
  /** Set on tasks, which get a completion control. */
  completed?: boolean;
};

export type EventCalendarHandlers = {
  onOpenEvent?: (event: CalendarEvent) => void;
  onToggleEvent?: (event: CalendarEvent, completed: boolean) => void;
  onSelectDate?: (isoDate: string) => void;
};
