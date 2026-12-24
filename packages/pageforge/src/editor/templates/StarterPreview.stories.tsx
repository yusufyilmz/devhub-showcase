import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { StarterPreview } from "./StarterPreview";
import { currentStarter } from "./starter-story-helpers";

const meta = {
  args: { starter: currentStarter("restaurant-menu") },
  component: StarterPreview,
  parameters: { layout: "padded" },
} satisfies Meta<typeof StarterPreview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Card: Story = {
  args: { size: "card" },
  play: async ({ canvasElement }) => {
    const preview = canvasElement.querySelector("[data-starter-preview='card']");
    await expect(preview).not.toBeNull();
    await expect(preview?.getAttribute("aria-hidden")).toBe("true");
  },
};

export const LargeDesktop: Story = {
  args: { device: "desktop", size: "large" },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector("[data-device='desktop']")).not.toBeNull();
  },
};

export const LargePhone: Story = {
  args: { device: "phone", size: "large" },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector("[data-device='phone']")).not.toBeNull();
  },
};

export const ChosenLook: Story = {
  args: { device: "desktop", look: "violet", size: "large" },
};
