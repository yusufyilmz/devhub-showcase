// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=604-7033
// source=packages/ui/src/sections/tasks-and-productivity/calendar/ConnectionState.tsx
// component=ConnectionState

import figma from "figma";

const instance = figma.selectedInstance;

const state =
  instance.getEnum("state", {
    connected: "connected",
    disconnected: "disconnected",
    empty: "empty",
    error: "error",
    loading: "loading",
  }) ?? "disconnected";
const text = (name: string) => {
  const t = instance.findText(name);
  return t.type === "TEXT" ? t.textContent : "";
};
const content = {
  connected: ["Calendar connected", "Pick which events to publish."],
  disconnected: ["No calendar connected", "Connected events stay private."],
  empty: ["No upcoming events", "New events stay private by default."],
  error: ["", ""],
  loading: ["Loading events…", "Europe/Madrid"],
};
const alert = state === "error" ? instance.findInstance("Shared error feedback") : undefined;
const [title, description] = content[state];
const props = {
  description: alert?.type === "INSTANCE" ? alert.getString("Description") : text(description),
  state,
  title: alert?.type === "INSTANCE" ? alert.getString("Title") : text(title),
};
const action = state === "loading" ? undefined : instance.findInstance("MyDevStudio / Button");
export default {
  example:
    action?.type === "INSTANCE"
      ? figma.code`<ConnectionState {...${JSON.stringify(props)}} action={{label:${JSON.stringify(action.getString("Label"))},onClick:handleCalendarAction}} />`
      : figma.code`<ConnectionState {...${JSON.stringify(props)}} />`,
  id: "mydevstudio-sections-calendar-connection-state",
  imports: ['import { ConnectionState } from "@shared/ui/sections/tasks-and-productivity";'],
  metadata: { nestable: true },
};
