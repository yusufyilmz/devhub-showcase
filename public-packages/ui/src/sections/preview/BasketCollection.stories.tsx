import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { BasketCollection } from "./BasketCollection";
import { basketLabels as labels } from "./preview.fixtures";

const checkout = {
  fields: <p>Collect and pay at the studio.</p>,
  onRequestPayment: fn(),
  pending: false,
  summary: <p>Wobble cup · €18</p>,
};
const meta = {
  args: { entries: [{ content: <p>Sample order · €18</p>, id: "sample" }], label: "Bag", labels },
  component: BasketCollection,
  title: "PageForge/Preview/Basket Collection",
} satisfies Meta<typeof BasketCollection>;
export default meta;
type Story = StoryObj<typeof meta>;

export const PublishedSample: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button")).toBeDisabled();
  },
};
export const HostCheckout: Story = {
  args: { checkout },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.queryByText(/Sample order/)).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button"));
    await expect(args.checkout?.onRequestPayment).toHaveBeenCalledWith();
  },
};
export const Pending: Story = {
  args: {
    checkout: { ...checkout, pending: true },
    labels: { ...labels, payment: "Ödeme", pending: "Lütfen bekleyin…", summary: "Sipariş özeti" },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button")).toBeDisabled();
  },
};
export const Empty: Story = {
  args: { entries: [] },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
};

export const AllVariants: Story = {
  render: () => (
    <StoryGallery stories={{ default: meta, Empty, HostCheckout, Pending, PublishedSample }} />
  ),
};
