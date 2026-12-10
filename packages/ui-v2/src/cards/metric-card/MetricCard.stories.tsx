import type { Meta, StoryObj } from "@storybook/react-vite";

import { MetricCard } from "./MetricCard";

const series = [
  { label: "Jan", value: 17 },
  { label: "Feb", value: 24 },
  { label: "Mar", value: 21 },
  { label: "Apr", value: 34 },
];

const meta = {
  args: {
    change: "+12.4%",
    label: "Monthly activity",
    series,
    trend: "up",
    value: "128",
  },
  component: MetricCard,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Cards/MetricCard",
} satisfies Meta<typeof MetricCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Up: Story = {};
export const Down: Story = { args: { change: "-3.1%", trend: "down" } };
export const Flat: Story = { args: { change: "0.0%", trend: "flat" } };
export const Compact: Story = { args: { view: "compact" } };
