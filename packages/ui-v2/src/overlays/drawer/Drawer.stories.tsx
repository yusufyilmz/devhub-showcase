import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { Button } from "../../actions/button";
import { Drawer, DrawerClose, DrawerContent, DrawerTrigger } from "./Drawer";

const meta = {
  args: {
    description: "Choose how this workspace looks.",
    direction: "bottom",
    title: "Display options",
  },
  component: DrawerContent,
  decorators: [
    (Story, context) => (
      <Drawer defaultOpen={context.name !== "Directions"} direction={context.args.direction}>
        <Story />
      </Drawer>
    ),
  ],
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI v2/Overlays/Drawer",
} satisfies Meta<typeof DrawerContent>;
export default meta;
type Story = StoryObj<typeof meta>;

const actions = (
  <DrawerClose asChild>
    <Button>Done</Button>
  </DrawerClose>
);

export const Default: Story = {
  args: { actions, children: "Theme, density and motion preferences." },
};

export const Directions: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="flex flex-wrap gap-(--spacing-sm)">
      {(["bottom", "top", "right", "left"] as const).map((direction) => (
        <Drawer direction={direction} key={direction}>
          <DrawerTrigger asChild>
            <Button variant="outline">{direction}</Button>
          </DrawerTrigger>
          <DrawerContent
            actions={actions}
            description="Choose how this workspace looks."
            direction={direction}
            title={`Drawer from ${direction}`}
          >
            Theme and density.
          </DrawerContent>
        </Drawer>
      ))}
    </div>
  ),
};

export const Interaction: Story = {
  args: { actions, children: "Theme, density and motion preferences." },
  play: async () => {
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(within(document.body).queryByRole("dialog")).toBeNull());
  },
};
