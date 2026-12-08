import type { Meta, StoryObj } from "@storybook/react-vite";

import { ScrollArea } from "./ScrollArea";

const meta = {
  component: ScrollArea,
  tags: ["autodocs"],
  title: "UI/Layout/Scrollable Container/Scroll Area",
} satisfies Meta<typeof ScrollArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Compact: Story = {
  args: {
    children: (
      <ul className="grid gap-s px-sm py-xs">
        {["Overview", "Appearance", "Templates", "Projects", "Publishing", "Account"].map(
          (item) => (
            <li key={item}>{item}</li>
          ),
        )}
      </ul>
    ),
    className: "h-28 w-60 rounded-lg border border-border bg-card text-sm",
    density: "compact",
    type: "always",
  },
};
