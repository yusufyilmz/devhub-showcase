import type { Meta, StoryObj } from "@storybook/react-vite";

import { MetricCard } from "./MetricCard";

const risingSeries = [
  { label: "Jan", value: 17 },
  { label: "Feb", value: 24 },
  { label: "Mar", value: 21 },
  { label: "Apr", value: 34 },
];

const seriesByTrend = {
  down: risingSeries.map((point, index) => ({ ...point, value: 34 - index * 6 })),
  flat: risingSeries.map((point) => ({ ...point, value: 22 })),
  up: risingSeries,
};

const meta = {
  args: {
    change: "+12.4%",
    label: "Monthly activity",
    series: risingSeries,
    trend: "up",
    value: "128",
  },
  component: MetricCard,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Cards/Metric Card",
} satisfies Meta<typeof MetricCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Up: Story = {};
export const Down: Story = { args: { change: "-4.1%", series: seriesByTrend.down, trend: "down" } };
export const Flat: Story = { args: { change: "0.0%", series: seriesByTrend.flat, trend: "flat" } };
export const Compact: Story = { args: { view: "compact" } };

export const VariantMatrix: Story = {
  render: (args) => (
    <div className="grid gap-md md:grid-cols-3">
      {(["regular", "compact"] as const).flatMap((view) =>
        (
          [
            ["up", "+12.4%"],
            ["down", "-4.1%"],
            ["flat", "0.0%"],
          ] as const
        ).map(([trend, change]) => (
          <MetricCard
            {...args}
            change={change}
            key={`${view}-${trend}`}
            trend={trend}
            view={view}
          />
        )),
      )}
    </div>
  ),
};

export const ChartReveal: Story = { args: { revealChart: true } };
