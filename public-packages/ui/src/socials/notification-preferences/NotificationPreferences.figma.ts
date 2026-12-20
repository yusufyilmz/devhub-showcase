// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=3083-4101
// source=public-packages/ui/src/socials/notification-preferences/NotificationPreferences.tsx
// component=NotificationPreferences

import figma from "figma";

const state = figma.selectedInstance.getEnum("State", {
  Default: "default",
  "Disabled by host": "disabled",
  "Enable failure": "failure",
  "Enable success": "success",
  Enabling: "enabling",
  "iOS installation": "ios",
  "Permission denied": "denied",
  "Setup required": "setup",
  Subscribed: "subscribed",
  Unsupported: "unsupported",
});
// These required booleans must override host defaults even when false.
function flag(value: boolean) {
  return value ? figma.code`{true}` : figma.code`{false}`;
}
const enabled = state === "subscribed" || state === "success";
const permission =
  state === "denied"
    ? "denied"
    : state === "unsupported"
      ? "unsupported"
      : enabled
        ? "granted"
        : "default";

export default {
  example: figma.code`<NotificationPreferences
    {...devicePreferences}
    configured=${flag(state !== "setup")}
    supported=${flag(state !== "unsupported")}
    permission="${permission}"
    requiresHomeScreen=${flag(state === "ios")}
    enabled=${flag(enabled)}
    disabled=${flag(state === "disabled")}
  />`,
  id: "mydevstudio-v2-notification-preferences",
  imports: ['import { NotificationPreferences } from "@mydevstudio/ui/notification-preferences";'],
  metadata: { nestable: true },
};
