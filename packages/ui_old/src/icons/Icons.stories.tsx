import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { themeOptions } from "@shared/config/theme";

import { ChatIcon, EditIcon, GitHubIcon, MenuIcon, PhoneIcon, SendIcon } from "./Icons";

const meta = { tags: ["autodocs"], title: "UI Old/Icons" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  render: () => (
    <div className="flex gap-4">
      <ChatIcon />
      <EditIcon />
      <GitHubIcon />
      <MenuIcon />
      <PhoneIcon />
      <SendIcon />
    </div>
  ),
};
export const Small: Story = {
  render: () => (
    <div className="flex gap-4">
      <ChatIcon fontSize="small" />
      <EditIcon fontSize="small" />
      <SendIcon fontSize="small" />
    </div>
  ),
};
export const Large: Story = {
  render: () => (
    <div className="flex gap-4">
      <ChatIcon fontSize="large" />
      <EditIcon fontSize="large" />
      <SendIcon fontSize="large" />
    </div>
  ),
};

export const ThemeDefaults: Story = {
  play: async ({ canvasElement }) => {
    const row = canvasElement.querySelector('[data-icon-color="primary"]');
    const icon = row?.querySelector("svg");
    const label = row?.querySelector("span");
    if (!icon || !label) throw new Error("Missing primary example");
    await expect(getComputedStyle(icon).fill).toBe(getComputedStyle(label).color);
  },
  render: () => (
    <div className="grid gap-md">
      {themeOptions["icon-color"].map((role) => (
        <div className="flex items-center gap-sm" data-icon-color={role} key={role}>
          <ChatIcon />
          <EditIcon />
          <SendIcon />
          <span className={role === "primary" ? "text-primary" : undefined}>{role}</span>
        </div>
      ))}
    </div>
  ),
};
