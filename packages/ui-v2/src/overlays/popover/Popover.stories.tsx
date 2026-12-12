import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { Button } from "../../actions/button";
import { Popover, PopoverContent, PopoverTrigger } from "./Popover";

const meta = {
  args: {
    align: "center",
    description: "Choose how content appears in your workspace.",
    side: "bottom",
    title: "Reading view",
  },
  component: PopoverContent,
  decorators: [
    (Story, context) =>
      context.name === "Sides" ? (
        <Story />
      ) : (
        <Popover defaultOpen={context.name === "Default"}>
          <PopoverTrigger asChild>
            <Button variant="outline">View options</Button>
          </PopoverTrigger>
          <Story />
        </Popover>
      ),
  ],
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Overlays/Popover",
} satisfies Meta<typeof PopoverContent>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <Button size="sm" variant="ghost">
        Compact
      </Button>
    ),
  },
};

export const Sides: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="grid grid-cols-2 place-items-center gap-(--spacing-lg) p-(--spacing-xl)">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Popover defaultOpen key={side}>
          <PopoverTrigger asChild>
            <Button variant="outline">{side}</Button>
          </PopoverTrigger>
          <PopoverContent description="Choose how content appears." side={side} title={side} />
        </Popover>
      ))}
    </div>
  ),
};

export const Interaction: Story = {
  args: {
    children: (
      <Button size="sm" variant="ghost">
        Compact
      </Button>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "View options" }));
    await expect(within(document.body).findByText("Reading view")).resolves.toBeTruthy();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(within(document.body).queryByText("Reading view")).toBeNull());
  },
};

export const Open: Story = {
  ...Default,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "View options" }));
    await waitFor(async () =>
      expect(await within(document.body).findByText("Reading view")).toBeVisible(),
    );
  },
};
