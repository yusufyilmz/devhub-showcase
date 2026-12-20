// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=240-4133
// source=public-packages/ui/src/forms/input-otp/InputOTP.tsx
// component=InputOTP

import figma from "figma";

const instance = figma.selectedInstance;
const state = instance.getPropertyValue("state");
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<InputOTP aria-label="Verification code"${renderProp("defaultValue", ["Digit 1", "Digit 2", "Digit 3", "Digit 4", "Digit 5", "Digit 6"].map((name) => instance.getString(name)).join(""))}${renderProp("invalid", state === "invalid" ? true : undefined)} />`,
  id: "mydevstudio-v2-input-otp",
  imports: ['import { InputOTP } from "@mydevstudio/ui/input-otp";'],
};
