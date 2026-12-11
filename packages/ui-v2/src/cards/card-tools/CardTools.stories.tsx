import type { Meta, StoryObj } from "@storybook/react-vite";
import { Braces, Database, Layers, Terminal, Workflow } from "lucide-react";

import { CardTools } from "./CardTools";

const tools = [
  { icon: <Terminal className="size-5" />, label: "Terminal" },
  { icon: <Braces className="size-5" />, label: "Code" },
  { icon: <Layers className="size-5" />, label: "Layers" },
  { href: "#workflow", icon: <Workflow className="size-5" />, label: "Workflow" },
  { icon: <Database className="size-5" />, label: "Database" },
];

const meta = {
  args: {
    description: "Icons lift on hover.",
    title: "Toolkit",
    tools,
  },
  component: CardTools,
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Cards/Card Tools",
} satisfies Meta<typeof CardTools>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Rest: Story = { args: { state: "rest" } };
export const Hover: Story = { args: { state: "hover" } };
