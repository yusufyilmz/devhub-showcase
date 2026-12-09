// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=240-4133
// source=packages/ui/src/forms/input-otp/input-otp.tsx
// component=InputOTP

import figma from "figma";

const instance = figma.selectedInstance;
const invalid = instance.getEnum("state", { filled: undefined, invalid: true, partial: undefined });
const digits = ["Digit 1", "Digit 2", "Digit 3", "Digit 4", "Digit 5", "Digit 6"]
  .map((name) => instance.getString(name).trim())
  .join("");
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<InputOTP maxLength={6} aria-label="Verification code"${renderProp("defaultValue", digits)}${renderProp("aria-invalid", invalid)}><InputOTPGroup><InputOTPSlot index={0} /><InputOTPSlot index={1} /><InputOTPSlot index={2} /><InputOTPSlot index={3} /><InputOTPSlot index={4} /><InputOTPSlot index={5} /></InputOTPGroup></InputOTP>`,
  id: "mydevstudio-input-otp",
  imports: ['import { InputOTP, InputOTPGroup, InputOTPSlot } from "@shared/ui/input-otp";'],
};
