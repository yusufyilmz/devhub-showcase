// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2361-1357
// source=packages/ui/src/sections/tasks-and-productivity/notifications/NotificationsSection.tsx
// component=NotificationBell

import figma from "figma";

const instance = figma.selectedInstance;

const notifications = instance.findInstance("MyDevStudio / Notifications");
const state =
  notifications.type === "INSTANCE"
    ? notifications.getEnum("State", {
        Empty: "empty",
        Error: "error",
        Loading: "loading",
        Open: "ready",
        Read: "ready",
        Unread: "ready",
      })
    : "ready";
const open =
  notifications.type === "INSTANCE" &&
  notifications.getEnum("State", {
    Empty: true,
    Error: true,
    Loading: true,
    Open: true,
    Read: false,
    Unread: false,
  });
const trigger =
  notifications.type === "INSTANCE" ? notifications.findInstance("Notifications") : undefined;
const props = {
  closeLabel: "Close",
  defaultOpen: open,
  state,
  title:
    trigger?.type === "INSTANCE" ? trigger.getString("Label") || "Notifications" : "Notifications",
};

export default {
  example: figma.code`<NotificationBell {...${JSON.stringify(props)}} items={notifications} onItemClick={handleNotification} onRetry={retryNotifications} />`,
  id: "mydevstudio-sections-notification-bell",
  imports: ['import { NotificationBell } from "@shared/ui/sections/tasks-and-productivity";'],
  metadata: { nestable: true },
};
