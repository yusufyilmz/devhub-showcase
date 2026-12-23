import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { BillingActions } from "./BillingActions";

const meta = {
  args: {
    actions: [
      { id: "choose", label: "Choose plan", onClick: fn() },
      { id: "manage", label: "Manage subscription", onClick: fn(), variant: "subtle" },
    ],
  },
  component: BillingActions,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Displays/Billing/Billing Actions",
} satisfies Meta<typeof BillingActions>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Choose plan" }));
    await expect(args.actions[0]?.onClick).toHaveBeenCalledOnce();
  },
};
export const Busy: Story = {
  args: { busy: true },
  play: async ({ canvas }) => {
    for (const button of canvas.getAllByRole("button")) await expect(button).toBeDisabled();
  },
};
export const Unavailable: Story = {
  args: {
    actions: [{ disabled: true, id: "choose", label: "Choose plan", onClick: fn() }],
    error: "This plan is temporarily unavailable.",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("alert")).toBeVisible();
    await expect(canvas.getByRole("button")).toBeDisabled();
  },
};

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ Busy, Default, default: meta, Unavailable }} wide />,
};
