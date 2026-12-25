import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { StoryGallery } from "../../__mocks__/StoryGallery";
import { StatCounter } from "./StatCounter";

const meta = {
  args: { className: "text-4xl font-semibold", suffix: "+", value: 12500 },
  component: StatCounter,
  tags: ["autodocs"],
  title: "UI/Effects/Text/Stat Counter",
} satisfies Meta<typeof StatCounter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const figure = canvasElement.querySelector("[data-stat-value]");
    await waitFor(() => expect(figure).toHaveTextContent("12,500"), { timeout: 3000 });
  },
};

export const Money: Story = {
  args: {
    format: { currency: "EUR", style: "currency" },
    suffix: "",
    value: 4820.5,
  },
};

export const Rating: Story = {
  args: { format: { minimumFractionDigits: 1 }, suffix: " / 5", value: 4.8 },
};

export const CountingDown: Story = { args: { from: 100, suffix: " open", value: 3 } };

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ CountingDown, Default, default: meta, Money, Rating }} />,
};
