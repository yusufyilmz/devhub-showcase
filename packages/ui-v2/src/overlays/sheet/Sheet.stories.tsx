import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { Button } from "../../actions/button";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "./Sheet";

const meta = {
  args: {
    description: "Choose how this workspace looks.",
    showCloseButton: true,
    side: "right",
    title: "Display options",
  },
  component: SheetContent,
  decorators: [
    (Story, context) => (
      <Sheet defaultOpen={context.name !== "Sides"}>
        <Story />
      </Sheet>
    ),
  ],
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI v2/Overlays/Sheet",
} satisfies Meta<typeof SheetContent>;
export default meta;
type Story = StoryObj<typeof meta>;

const actions = (
  <SheetClose asChild>
    <Button>Apply</Button>
  </SheetClose>
);

export const Default: Story = {
  args: { actions, children: "Theme, density and motion preferences." },
};

export const Sides: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="flex flex-wrap gap-(--spacing-sm)">
      {(["right", "top", "bottom", "left"] as const).map((side) => (
        <Sheet key={side}>
          <SheetTrigger asChild>
            <Button variant="outline">{side}</Button>
          </SheetTrigger>
          <SheetContent
            actions={actions}
            description="Choose how this workspace looks."
            side={side}
            title={`Sheet from ${side}`}
          >
            Theme and density.
          </SheetContent>
        </Sheet>
      ))}
    </div>
  ),
};

export const WithoutCloseButton: Story = {
  args: { actions, children: "Use Apply to close.", showCloseButton: false },
};

export const Interaction: Story = {
  args: { actions, children: "Theme, density and motion preferences." },
  play: async () => {
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(within(document.body).queryByRole("dialog")).toBeNull());
  },
};
