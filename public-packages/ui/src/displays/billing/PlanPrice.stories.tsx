import type { Meta, StoryObj } from "@storybook/react-vite";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { PlanPrice } from "./PlanPrice";

const meta = {
  args: { description: "Includes 20 exports each month.", interval: " / month", price: "$18" },
  component: PlanPrice,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Displays/Billing/Plan Price",
} satisfies Meta<typeof PlanPrice>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const OneTime: Story = {
  args: { description: "One-time payment", interval: undefined, price: "€50" },
};

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ Default, default: meta, OneTime }} wide />,
};
