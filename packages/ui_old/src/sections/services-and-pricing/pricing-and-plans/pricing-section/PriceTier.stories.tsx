import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PriceTier } from "./PriceTier";

const meta = {
  args: {
    features: ["One concept", "Two revisions", "Web-ready files"],
    price: "€250",
    summary: "One small illustration.",
    title: "Spot illustration",
  },
  component: PriceTier,
  decorators: [
    (Story) => (
      <div className="w-full max-w-[27.5rem]">
        <Story />
      </div>
    ),
  ],
  id: "ui-old-sections-price-tier",
  title: "UI Old/Sections/Services And Pricing/Pricing And Plans/Pricing Section/Price Tier",
} satisfies Meta<typeof PriceTier>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Featured: Story = {
  args: {
    action: { href: "/commissions/spot", label: "Request an illustration" },
    features: ["One concept"],
    state: "featured",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("listitem")).toHaveLength(1);
    await expect(canvas.getByRole("link", { name: "Request an illustration" })).toHaveAttribute(
      "href",
      "/commissions/spot",
    );
  },
};
