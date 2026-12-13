import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Banner } from "./Banner";

const meta = {
  args: { children: "Your workspace is private until you publish.", tone: "default" },
  argTypes: {
    tone: { control: "select", options: ["default", "info", "success", "error"] },
  },
  component: Banner,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Feedback/Banner",
} satisfies Meta<typeof Banner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Tones: Story = {
  play: async ({ canvas }) => {
    const messages = [
      canvas.getByText("Your workspace is private until you publish."),
      canvas.getByText("A new version is ready to review."),
      canvas.getByText("Your portfolio is live."),
      canvas.getByText("Publishing failed. Try again."),
    ];
    const tints = new Set<string>();
    for (const message of messages) {
      const banner = message.closest('[data-slot="banner"]');
      const tile = banner?.querySelector('[data-slot="banner-icon"]');
      if (!banner || !tile) {
        throw new Error("Missing banner or icon tile");
      }
      await expect(getComputedStyle(banner).boxShadow).toContain("0px 0.5px 1px 0px");
      await expect(getComputedStyle(message).lineHeight).toBe("18px");
      const tint = getComputedStyle(tile).backgroundColor;
      await expect(tint).toMatch(/\b0\.14\)$/);
      tints.add(tint);
    }
    await expect(tints.size).toBe(messages.length);
  },
  render: () => (
    <div className="flex max-w-xl flex-col gap-sm">
      <Banner>Your workspace is private until you publish.</Banner>
      <Banner tone="info">A new version is ready to review.</Banner>
      <Banner tone="success">Your portfolio is live.</Banner>
      <Banner tone="error">Publishing failed. Try again.</Banner>
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <VariantGallery
      variants={[
        ["Default", <Banner key="Default">Your workspace is private until you publish.</Banner>],
        [
          "Info",
          <Banner key="Info" tone="info">
            A new version is ready to review.
          </Banner>,
        ],
        [
          "Success",
          <Banner key="Success" tone="success">
            Your portfolio is live.
          </Banner>,
        ],
        [
          "Error",
          <Banner key="Error" tone="error">
            Publishing failed. Try again.
          </Banner>,
        ],
      ]}
    />
  ),
};
