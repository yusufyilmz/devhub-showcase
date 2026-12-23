import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { figmaDesign } from "../../story-helpers/figmaDesign";
import { StoryGallery } from "../../story-helpers/StoryGallery";
import { NotificationPreferences } from "./NotificationPreferences";

const done = async () => {};
const meta = {
  args: {
    canInstall: true,
    configured: true,
    enabled: false,
    installed: false,
    liveStatus:
      "Live updates: connected. Background reminders can reach this device when the app is closed.",
    onAllowForeground: done,
    onDisable: done,
    onEnable: done,
    onInstall: done,
    onTest: done,
    permission: "default",
    requiresHomeScreen: false,
    supported: true,
  },
  component: NotificationPreferences,
  parameters: { design: figmaDesign("3083:4101") },
  tags: ["autodocs"],
  title: "UI/Socials/Notification Preferences",
} satisfies Meta<typeof NotificationPreferences>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Subscribed: Story = {
  args: { canInstall: false, enabled: true, permission: "granted" },
};
export const IOSInstallation: Story = {
  args: { canInstall: false, requiresHomeScreen: true },
  render: (args) => (
    <div className="max-w-[343px]">
      <NotificationPreferences {...args} />
    </div>
  ),
};
export const SetupRequired: Story = {
  args: { configured: false, liveStatus: "In-app alerts remain available." },
};
export const Unsupported: Story = {
  args: {
    canInstall: false,
    liveStatus: "In-app alerts remain available.",
    permission: "unsupported",
    supported: false,
  },
};
export const PermissionDenied: Story = { args: { canInstall: false, permission: "denied" } };
export const DisabledByHost: Story = {
  args: { disabled: true, installed: true, permission: "granted" },
};
export const Enabling: Story = {
  args: { onEnable: () => new Promise<void>(() => {}) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Enable notifications/ }));
    for (const button of canvas.getAllByRole("button")) await expect(button).toBeDisabled();
  },
};
export const EnableFailure: Story = {
  args: {
    onEnable: async () => {
      throw new Error("Offline");
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Enable notifications/ }));
    await expect(await canvas.findByRole("alert")).toBeVisible();
    await expect(canvas.getByRole("button", { name: /Enable notifications/ })).toBeEnabled();
  },
};
export const EnableSuccess: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Enable notifications/ }));
    await expect(await canvas.findByRole("status")).toHaveTextContent("Notifications enabled");
    await expect(canvas.getByRole("button", { name: /Send test/ })).toBeEnabled();
  },
  render: function Success(args) {
    const [enabled, setEnabled] = useState(false);
    return (
      <NotificationPreferences
        {...args}
        enabled={enabled}
        onDisable={async () => setEnabled(false)}
        onEnable={async () => setEnabled(true)}
        permission={enabled ? "granted" : "default"}
      />
    );
  },
};

export const AllVariants: Story = {
  render: () => (
    <StoryGallery
      stories={{
        Default,
        DisabledByHost,
        default: meta,
        EnableFailure,
        Enabling,
        IOSInstallation,
        PermissionDenied,
        SetupRequired,
        Subscribed,
        Unsupported,
      }}
    />
  ),
};
