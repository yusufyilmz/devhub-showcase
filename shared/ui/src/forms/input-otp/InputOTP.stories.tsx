import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { InputOTP } from "./index";

const meta = {
  args: { "aria-label": "Verification code" },
  component: InputOTP,
  parameters: { globals: { brand: "default", theme: "platform" }, layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Forms/Input OTP",
} satisfies Meta<typeof InputOTP>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Partial: Story = { args: { defaultValue: "12" } };

export const Filled: Story = { args: { defaultValue: "123456" } };

/** Each slot takes its own theme colour for its border. */
export const Colorful: Story = {
  args: { colorful: true, defaultValue: "123456" },
  play: async ({ canvasElement }) => {
    const slots = [...canvasElement.querySelectorAll('[data-slot="input-otp-slot"]')];
    await expect(slots).toHaveLength(6);
    await expect(
      new Set(slots.map((slot) => getComputedStyle(slot).borderColor)).size,
    ).toBeGreaterThan(1);
  },
};

export const ColorfulPartial: Story = { args: { colorful: true, defaultValue: "12" } };

export const ColorfulInvalid: Story = {
  args: { colorful: true, defaultValue: "12345", invalid: true },
};

export const Invalid: Story = { args: { defaultValue: "12345", invalid: true } };

export const Disabled: Story = { args: { defaultValue: "12", disabled: true } };

function ControlledExample() {
  const [code, setCode] = useState("");
  return (
    <div className="grid gap-s">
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

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        ["Empty", <InputOTP aria-label="Empty verification code" key="Empty" />],
        [
          "Partially filled",
          <InputOTP
            aria-label="Partial verification code"
            defaultValue="12"
            key="Partially filled"
          />,
        ],
        [
          "Filled",
          <InputOTP aria-label="Complete verification code" defaultValue="123456" key="Filled" />,
        ],
        [
          "Colorful",
          <InputOTP
            aria-label="Colorful verification code"
            colorful
            defaultValue="123456"
            key="Colorful"
          />,
        ],
        [
          "Colorful and partially filled",
          <InputOTP
            aria-label="Partial colorful verification code"
            colorful
            defaultValue="12"
            key="Colorful and partially filled"
          />,
        ],
        [
          "Colorful and invalid",
          <InputOTP
            aria-label="Invalid colorful code"
            colorful
            defaultValue="12345"
            invalid
            key="Colorful and invalid"
          />,
        ],
        [
          "Invalid",
          <InputOTP
            aria-label="Invalid verification code"
            defaultValue="12345"
            invalid
            key="Invalid"
          />,
        ],
        [
          "Disabled",
          <InputOTP
            aria-label="Disabled verification code"
            defaultValue="12"
            disabled
            key="Disabled"
          />,
        ],
        [
          "Four digits",
          <InputOTP aria-label="Four-digit verification code" key="Four digits" length={4} />,
        ],
        ["Controlled", <ControlledExample key="Controlled" />],
      ]}
    />
  ),
};
