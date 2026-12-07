import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { REGEXP_ONLY_DIGITS } from "input-otp";

import { InputOTP, InputOTPGroup, InputOTPSlot } from "./input-otp";

function VerificationCode({ initialValue = "", invalid = false }) {
  const [value, setValue] = useState(initialValue);

  return (
    <InputOTP
      aria-invalid={invalid}
      aria-label="Verification code"
      maxLength={6}
      onChange={setValue}
      pattern={REGEXP_ONLY_DIGITS}
      value={value}
    >
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  );
}

const meta = {
  component: VerificationCode,
  tags: ["autodocs"],
  title: "UI/Forms/Input OTP",
} satisfies Meta<typeof VerificationCode>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Partial: Story = { args: { initialValue: "12" } };
export const Filled: Story = { args: { initialValue: "123456" } };
export const Invalid: Story = { args: { initialValue: "123450", invalid: true } };
