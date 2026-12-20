import type { DragEvent, RefObject } from "react";

import type { CalendarEvent } from "./types";

const eventDragType = "application/x-event-calendar-item";

export type CalendarDrag = {
  source: (event: CalendarEvent) =>
    | {
        draggable: true;
        onDragEnd: () => void;
        onDragStart: (drag: DragEvent) => void;
      }
    | undefined;
  target: (
    date: string,
    hour?: number | null | ((drag: DragEvent) => number),
  ) => {
    onDragOver: (drag: DragEvent) => void;
    onDrop: (drag: DragEvent) => void;
  };
};

export function calendarDrag(
  dragged: RefObject<CalendarEvent | null>,
  events: CalendarEvent[],
  onMove: (event: CalendarEvent, date: string, hour?: number | null) => void,
  canMove: (event: CalendarEvent) => boolean,
): CalendarDrag {
  return {
    source(event) {
      if (!canMove(event)) return undefined;
      return {
        draggable: true,
        onDragEnd: () => {
          dragged.current = null;
        },
        onDragStart(drag) {
          drag.dataTransfer.effectAllowed = "move";
          drag.dataTransfer.setData(eventDragType, event.id);
          dragged.current = event;
        },
      };
    },
    target(date, hour) {
      return {
        onDragOver(drag) {
          if (!dragged.current || !drag.dataTransfer.types.includes(eventDragType)) return;
          drag.preventDefault();
          drag.dataTransfer.dropEffect = "move";
        },
        onDrop(drag) {
          const previous = dragged.current;
          if (!previous || drag.dataTransfer.getData(eventDragType) !== previous.id) return;
          drag.preventDefault();
          dragged.current = null;
          const event = events.find(({ date, id }) => date === previous.date && id === previous.id);
          if (event && canMove(event))
            onMove(event, date, typeof hour === "function" ? hour(drag) : hour);
        },
      };
    },
  };
}
