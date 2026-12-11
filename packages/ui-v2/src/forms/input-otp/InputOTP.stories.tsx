import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";

import { InputOTP } from "./index";

const meta = {
  args: { "aria-label": "Verification code" },
  component: InputOTP,
  parameters: { globals: { brand: "platform" }, layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Forms/Input OTP",
} satisfies Meta<typeof InputOTP>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Partial: Story = { args: { defaultValue: "12" } };

export const Filled: Story = { args: { defaultValue: "123456" } };

export const Invalid: Story = { args: { defaultValue: "12345", invalid: true } };

export const Disabled: Story = { args: { defaultValue: "12", disabled: true } };

function ControlledExample() {
  const [code, setCode] = useState("");
  return (
    <div className="grid gap-(--spacing-s)">
      <InputOTP aria-label="Verification code" onChange={setCode} value={code} />
      <p className="text-sm text-muted-foreground">Entered: {code || "none"}</p>
    </div>
  );
}

export const Controlled: Story = { render: () => <ControlledExample /> };

export const Interaction: Story = {
  play: async ({ canvas }) => {
    const input = canvas.getByRole("textbox", { name: "Verification code" });
    await userEvent.click(input);
    await userEvent.keyboard("123");
    await expect(input).toHaveValue("123");
  },
};
