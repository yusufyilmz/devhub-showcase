// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1336-27791
// source=packages/ui-v2/src/editors/draft-recovery/DraftRecovery.tsx
// component=DraftRecovery

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("State", {
  Checking: "checking",
  Conflict: "conflict",
  Failed: "failed",
  Found: "found",
  Pending: "pending",
  Ready: "ready",
  Saved: "saved",
  Saving: "saving",
});

export default {
  example: figma.code`<DraftRecovery${renderProp("title", instance.getString("Title"))}${renderProp("state", state)} description={feedback} actions={recoveryActions} />`,
  id: "mydevstudio-v2-draft-recovery",
  imports: ['import { DraftRecovery } from "@shared/ui-v2/draft-recovery";'],
};
