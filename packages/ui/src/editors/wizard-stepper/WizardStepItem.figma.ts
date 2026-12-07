// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=868-17997
// source=packages/ui/src/editors/wizard-stepper/WizardStepper.tsx
// component=WizardStepItem

import figma from "figma";

const instance = figma.selectedInstance;
const state = instance.getEnum("state", {
  complete: "complete",
  current: "current",
  error: "error",
  upcoming: "upcoming",
});
const { renderProp } = figma.helpers.react;
const props = figma.code`${renderProp("state", state)}`;

export default {
  example: figma.code`<WizardStepItem${props} title="Choose a start" />`,
  id: "mydevstudio-wizard-step-item",
  imports: ['import { WizardStepItem } from "@shared/ui/editors";'],
};
