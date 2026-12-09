// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1959-1308
// source=packages/ui/src/sections/fitness-and-nutrition/workout/SetDetail.tsx
// component=SetDetail

import figma from "figma";

const instance = figma.selectedInstance;

const mode = instance.getEnum("Mode", { Entry: "entry", Logged: "logged", Rest: "rest" });
const context = mode === "rest" ? "Rest context" : mode === "logged" ? "Logged context" : "Context";
const value = mode === "rest" ? "Rest value" : mode === "logged" ? "Logged value" : "Value";
const detail = mode === "rest" ? "Rest detail" : mode === "logged" ? "Logged detail" : "Detail";
const props = {
  context: instance.getString(context),
  detail: instance.getString(detail),
  mode,
  value: instance.getString(value),
};
function example() {
  if (mode !== "entry") return figma.code`<SetDetail {...${JSON.stringify(props)}} />`;
  const reps = instance.findInstance("Reps input");
  const load = instance.findInstance("Load (kg) input");
  const fields = instance.findLayers((layer) => layer.type === "TEXT" && layer.name === "Label");
  const inputs = {
    load: load.type === "INSTANCE" ? load.getString("Text") : "",
    loadLabel: fields[1]?.type === "TEXT" ? fields[1].textContent : "Load (kg)",
    reps: reps.type === "INSTANCE" ? reps.getString("Text") : "",
    repsLabel: fields[0]?.type === "TEXT" ? fields[0].textContent : "Reps",
  };
  return figma.code`<SetDetail {...${JSON.stringify(props)}} inputs={{ ...${JSON.stringify(inputs)}, onChange: handleSetChange }} />`;
}
export default {
  example: example(),
  id: "mydevstudio-sections-workout-set-detail",
  imports: ['import { SetDetail } from "@shared/ui/sections/fitness-and-nutrition";'],
  metadata: { nestable: true },
};
