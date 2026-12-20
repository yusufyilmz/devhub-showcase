import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Button } from "../button";
import { Toolbar, type ToolbarProps } from "./Toolbar";

const onPublish = fn();

function PageActionsToolbar(props: ToolbarProps) {
  return (
    <Toolbar {...props}>
      <a className="rounded-sm text-primary underline-offset-4 hover:underline" href="#preview">
        Preview site
      </a>
      <Button disabled variant="ghost">
        Discard changes
      </Button>
      <Button onClick={onPublish}>Publish page</Button>
    </Toolbar>
  );
}

const meta = {
  args: { "aria-label": "Page actions" },
  component: Toolbar,
  render: (args) => <PageActionsToolbar {...args} />,
  tags: ["autodocs"],
  title: "UI/Actions/Toolbar",
} satisfies Meta<typeof Toolbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Wrapping: Story = {
  args: { className: "max-w-3xs" },
  play: async ({ canvas, userEvent }) => {
    const publish = canvas.getByRole("button", { name: "Publish page" });
    await userEvent.tab();
    await expect(canvas.getByRole("link", { name: "Preview site" })).toHaveFocus();
    await userEvent.tab();
    await expect(publish).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(onPublish).toHaveBeenCalled();
  },
};

export const Stacked: Story = {
  args: { className: "max-w-3xs", layout: "stacked" },
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        ["Wrap", <PageActionsToolbar aria-label="Wrapping page actions" key="Wrap" />],
        [
          "Narrow",
          <PageActionsToolbar
            aria-label="Narrow page actions"
            className="max-w-3xs"
            key="Narrow"
          />,
        ],
        [
          "Stacked",
          <PageActionsToolbar
            aria-label="Stacked page actions"
            className="max-w-3xs"
            key="Stacked"
            layout="stacked"
          />,
        ],
      ]}
    />
  ),
};
