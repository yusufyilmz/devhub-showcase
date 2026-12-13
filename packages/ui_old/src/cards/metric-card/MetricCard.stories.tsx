import type { Meta, StoryObj } from "@storybook/react-vite";
import { cn } from "cn";

import { MetricCard } from "./MetricCard";
import type { MetricCardProps } from "./types";

const meta = {
  args: { label: "Monthly activity", value: 128 },
  component: MetricCard,
  parameters: { layout: "fullscreen", pageCanvas: true },
  tags: ["autodocs"],
  title: "UI Old/Cards/Metric Card",
} satisfies Meta<typeof MetricCard>;

export default meta;
type Story = StoryObj<typeof meta>;

const trends = [
  ["up", "+12.4%", [17, 24, 21, 34, 29, 44]],
  ["down", "−4.1%", [44, 38, 29, 32, 24, 17]],
  ["flat", "0.0%", [27, 28, 27, 26, 28, 27]],
] as const;

function metricVariants(view: MetricCardProps["view"]): Story {
  return {
    render: (args) => (
      <div className="grid min-h-screen place-items-center p-lg">
        <div
          className={cn(
            "grid w-full justify-items-center gap-sm sm:grid-cols-3",
            view === "compact" ? "max-w-[48.375rem]" : "max-w-[65.25rem]",
          )}
        >
          {trends.map(([trend, change, values]) => (
            <MetricCard
              {...args}
              bars={{
                label: "Activity by week",
                series: values.map((value, index) => ({ label: `Week ${index + 1}`, value })),
              }}
              change={change}
              className={view === "compact" ? "max-w-[250px]" : "max-w-[340px]"}
              key={trend}
              trend={trend}
              view={view}
            />
          ))}
        </div>
      </div>
    ),
  };
}

export const Regular: Story = metricVariants("regular");
export const Compact: Story = metricVariants("compact");
