// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1959-1002
// source=packages/ui/src/sections/fitness-and-nutrition/workout/SetLogRow.tsx
// component=SetLogRow

import figma from "figma";

const instance = figma.selectedInstance;

const status = instance.findInstance("Status");
const props = {
  detail: instance.getString("Result"),
  label: instance.getString("Set"),
  state: status.type === "INSTANCE" ? status.getString("Label") : "",
};

export default {
  example: figma.code`<SetLogRow {...${JSON.stringify(props, null, 2)}} />`,
  id: "mydevstudio-sections-set-log-row",
  imports: ['import { SetLogRow } from "@shared/ui/sections/fitness-and-nutrition";'],
  metadata: { nestable: true },
};
