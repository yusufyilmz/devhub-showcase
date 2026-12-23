import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import {
  type PreviewAppearance,
  type PreviewDevice,
  PreviewToolbar,
  type PreviewZoom,
} from "./PreviewToolbar";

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
  title: "UI/Layout/Preview Toolbar",
} satisfies Meta<typeof PreviewToolbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Dark: Story = { args: { appearance: "dark" } };

export const Phone: Story = { args: { device: "phone" } };

export const NarrowTranslatedLabels: Story = {
  args: {
    appearance: "dark",
    device: "phone",
    labels: {
      dark: "Thème sombre",
      desktop: "Ordinateur",
      light: "Thème clair",
      phone: "Téléphone",
    },
  },
  render: (args) => (
    <div className="w-full max-w-[320px]">
      <PreviewToolbar {...args} />
    </div>
  ),
};

export const Interactive: Story = {
  play: async ({ canvas, userEvent }) => {
    const phone = canvas.getByRole("button", { name: "Phone" });
    const dark = canvas.getByRole("button", { name: "Dark" });
    await userEvent.click(phone);
    await userEvent.click(dark);
    const zoom = canvas.getByRole("button", { name: "75%" });
    zoom.focus();
    await userEvent.keyboard("{Enter}");
    await expect(zoom).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByRole("button", { name: "Fit" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
    await expect(phone).toHaveAttribute("aria-pressed", "true");
    await expect(dark).toHaveAttribute("aria-pressed", "true");
  },
  render: () => {
    const [zoom, setZoom] = useState<PreviewZoom>("fit");
    const [device, setDevice] = useState<PreviewDevice>("desktop");
    const [appearance, setAppearance] = useState<PreviewAppearance>("light");
    return (
      <PreviewToolbar
        appearance={appearance}
        device={device}
        onAppearanceChange={setAppearance}
        onDeviceChange={setDevice}
        onZoomChange={setZoom}
        zoom={zoom}
      />
    );
  },
};

export const AllVariants: Story = {
  render: () => (
    <StoryGallery stories={{ Dark, Default, default: meta, NarrowTranslatedLabels, Phone }} wide />
  ),
};
