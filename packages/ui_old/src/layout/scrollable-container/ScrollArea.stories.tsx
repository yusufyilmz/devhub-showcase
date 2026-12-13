import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { ScrollArea } from "./ScrollArea";

const meta = {
  component: ScrollArea,
  tags: ["autodocs"],
  title: "UI Old/Layout/Scrollable Container/Scroll Area",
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
    className: "h-[112px] w-[240px] rounded-lg border border-border bg-card text-sm",
    density: "compact",
    type: "always",
    viewportLabel: "Settings pages",
  },
  play: async ({ canvas, userEvent }) => {
    const viewport = canvas.getByRole("region", { name: "Settings pages" });
    await userEvent.tab();
    await expect(viewport).toHaveFocus();
  },
};
