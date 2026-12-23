import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { BillingOverview } from "./BillingOverview";

const meta = {
  args: {
    details: <p>Renews monthly.</p>,
    features: [
      {
        id: "exports",
        label: "Exports",
        status: "Available",
        usage: { description: "8 of 20 exports used", label: "Exports used", max: 20, value: 8 },
      },
      { id: "support", label: "Support", status: "Included" },
    ],
    title: "Team plan",
  },
  component: BillingOverview,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Displays/Billing/Billing Overview",
} satisfies Meta<typeof BillingOverview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("progressbar", { name: "Exports used" })).toHaveAttribute(
      "value",
      "8",
    );
  },
};
export const LimitReached: Story = {
  args: {
    features: [
      {
        id: "exports",
        label: "Exports",
        status: "Limit reached",
        usage: { description: "No exports remaining", label: "Exports used", max: 20, value: 22 },
      },
    ],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("progressbar")).toHaveAttribute("value", "20");
  },
};

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ Default, default: meta, LimitReached }} wide />,
};
