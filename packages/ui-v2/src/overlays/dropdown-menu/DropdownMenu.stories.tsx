import type { Meta, StoryObj } from "@storybook/react-vite";
import { Archive, Copy, Trash2 } from "lucide-react";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { IconButton } from "../../actions/icon-button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./DropdownMenu";

const meta = {
  args: {
    align: "start",
    label: "Document",
  },
  component: DropdownMenuContent,
  decorators: [
    (Story, context) => (
      <DropdownMenu defaultOpen={context.name === "Default"}>
        <DropdownMenuTrigger asChild>
          <IconButton aria-label="Document actions" variant="ghost">
            <span aria-hidden>…</span>
          </IconButton>
        </DropdownMenuTrigger>
        <Story />
      </DropdownMenu>
    ),
  ],
  parameters: { layout: "centered" },
  render: (args) => (
    <DropdownMenuContent {...args}>
      <DropdownMenuItem icon={<Copy aria-hidden />} onSelect={() => {}} shortcut="⌘D">
        Duplicate
      </DropdownMenuItem>
      <DropdownMenuItem icon={<Archive aria-hidden />} onSelect={() => {}}>
        Archive
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem destructive disabled icon={<Trash2 aria-hidden />} onSelect={() => {}}>
        Delete
      </DropdownMenuItem>
    </DropdownMenuContent>
  ),
  tags: ["autodocs"],
  title: "UI V2/Overlays/Dropdown Menu",
} satisfies Meta<typeof DropdownMenuContent>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Interaction: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Document actions" });
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard("{Escape}");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const Open: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Document actions" }));
    await waitFor(async () => expect(await within(document.body).findByRole("menu")).toBeVisible());
  },
};
