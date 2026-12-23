import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { BillingActions } from "./BillingActions";
import { BillingPanel } from "./BillingPanel";
import { PlanPrice } from "./PlanPrice";

const meta = {
  args: { children: <p>Review your plan and billing details.</p> },
  component: BillingPanel,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Displays/Billing/Billing Panel",
} satisfies Meta<typeof BillingPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithActions: Story = {
  args: {
    children: (
      <>
        <PlanPrice description="Includes 20 exports each month." interval=" / month" price="$18" />
        <BillingActions actions={[{ id: "change", label: "Change plan", onClick: fn() }]} />
      </>
    ),
  },
};

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ Default, default: meta, WithActions }} wide />,
};
