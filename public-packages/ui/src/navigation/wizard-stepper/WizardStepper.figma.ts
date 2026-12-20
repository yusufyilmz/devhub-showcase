// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=868-18010
// source=public-packages/ui/src/navigation/wizard-stepper/WizardStepper.tsx
// component=WizardStepper

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const viewport = instance.getEnum("viewport", { desktop: "desktop", mobile: "mobile" });
const current = instance.getEnum("current", { "1": 1, "2": 2, "3": 3 });
const error = instance.getEnum("state", { error: true, normal: false });

export default {
  example: figma.code`<WizardStepper${renderProp("viewport", viewport)}${renderProp("current", current)}${error ? " error errorMessage={stepError}" : ""} steps={steps} />`,
  id: "mydevstudio-v2-wizard-stepper",
  imports: ['import { WizardStepper } from "@mydevstudio/ui/wizard-stepper";'],
};
