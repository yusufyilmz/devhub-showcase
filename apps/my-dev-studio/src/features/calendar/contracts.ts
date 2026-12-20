import type { StudioTask } from "@internal/lib/services/studio-calendar";
import type { CalendarItem } from "@internal/types";

export type { StudioTask };

export interface CalendarData {
  connection: "connected" | "disconnected" | "expired" | "unavailable";
  items: CalendarItem[];
  tasks: StudioTask[];
  warnings: string[];
}
