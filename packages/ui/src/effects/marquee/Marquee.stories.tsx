import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Card } from "../../cards/card";
import { Marquee } from "./Marquee";

const names = ["Portfolio", "Restaurant", "Blog", "Shop", "Studio", "Journal"];

const meta = {
  args: {
    children: names.map((name) => (
      <span className="whitespace-nowrap text-sm text-muted-foreground" key={name}>
        {name}
      </span>
    )),
    label: "Templates",
  },
  component: Marquee,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Effects/Marquee",
} satisfies Meta<typeof Marquee>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Paused: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Pause Templates" }));
    await expect(canvas.getByRole("button", { name: "Play Templates" })).toBeVisible();
  },
};

export const SlowCards: Story = {
  args: {
    children: names.map((name) => (
      <Card className="w-48" key={name} title={name}>
        A starting point.
      </Card>
    )),
    duration: 40,
  },
};
