import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { type PreviewAppearance, type PreviewDevice, PreviewToolbar } from "./PreviewToolbar";

const meta = {
  args: {
    appearance: "light",
    device: "desktop",
    onAppearanceChange: () => {},
    onDeviceChange: () => {},
  },
  component: PreviewToolbar,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Layout/PreviewToolbar",
} satisfies Meta<typeof PreviewToolbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Dark: Story = { args: { appearance: "dark" } };

export const Phone: Story = { args: { device: "phone" } };

export const Interactive: Story = {
  render: () => {
    const [device, setDevice] = useState<PreviewDevice>("desktop");
    const [appearance, setAppearance] = useState<PreviewAppearance>("light");
    return (
      <PreviewToolbar
        appearance={appearance}
        device={device}
        onAppearanceChange={setAppearance}
        onDeviceChange={setDevice}
      />
    );
  },
};
