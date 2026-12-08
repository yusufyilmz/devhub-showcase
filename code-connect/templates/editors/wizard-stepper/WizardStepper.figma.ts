// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=868-18010
// source=packages/ui/src/editors/wizard-stepper/WizardStepper.tsx
// component=WizardStepper

import figma from "figma";

const instance = figma.selectedInstance;
const current = instance.getEnum("current", { "1": 1, "2": 2, "3": 3 });
const error = instance.getEnum("state", { error: true, normal: false });
const { renderProp } = figma.helpers.react;
const props = figma.code`${renderProp("current", current)}${renderProp("error", error)}`;

export default {
  example: figma.code`<WizardStepper${props} steps={steps} />`,
  id: "mydevstudio-wizard-stepper",
  imports: ['import { WizardStepper } from "@shared/ui/editors";'],
};
