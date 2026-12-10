import type { Meta, StoryObj } from "@storybook/react-vite";
import { PenTool, Wrench } from "lucide-react";

import { CardTools } from "./CardTools";

const tools = [
  { icon: <Wrench className="size-4" />, label: "Settings" },
  { href: "#design", icon: <PenTool className="size-4" />, label: "Design" },
];

const meta = {
  args: {
    description: "Icons lift on hover.",
    title: "Toolkit",
    tools,
  },
  component: CardTools,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Cards/CardTools",
} satisfies Meta<typeof CardTools>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Rest: Story = { args: { state: "rest" } };
export const Hover: Story = { args: { state: "hover" } };
