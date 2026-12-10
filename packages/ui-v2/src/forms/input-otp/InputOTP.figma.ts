// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=240-4133
// source=packages/ui-v2/src/forms/input-otp/InputOTP.tsx
// component=InputOTP

import figma from "figma";

const instance = figma.selectedInstance;
const state = instance.getPropertyValue("state");
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<InputOTP aria-label="Verification code"${renderProp("defaultValue", instance.getString("Digit 1#240:18") + instance.getString("Digit 2#240:22"))}${renderProp("invalid", state === "invalid" ? true : undefined)} />`,
  id: "mydevstudio-v2-input-otp",
  imports: ['import { InputOTP } from "@shared/ui-v2/input-otp";'],
};
