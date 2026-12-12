import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Button, expressiveButtonVariants } from "../button";
import { ActionGroup } from "./ActionGroup";

const meta = {
  args: {
    "aria-label": "Project actions",
    children: (
      <>
        <Button variant="outline">Edit</Button>
        <Button variant="secondary">Duplicate</Button>
        <Button variant="destructive">Delete</Button>
      </>
    ),
  },
  argTypes: { layout: { control: "select", options: ["inline", "stacked"] } },
  component: ActionGroup,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Actions/Action Group",
} satisfies Meta<typeof ActionGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Inline: Story = {};

export const Stacked: Story = { args: { layout: "stacked" } };

const openEditor = fn();
const pairActions = (
  <>
    <Button onClick={openEditor} presentation="expressive">
      Edit project
    </Button>
    <a className={expressiveButtonVariants({ variant: "outline" })} href="#project-preview">
      Preview project
    </a>
  </>
);

export const Pair: Story = {
  args: {
    children: pairActions,
  },
  play: async ({ canvas, userEvent }) => {
    openEditor.mockClear();
    await userEvent.click(canvas.getByRole("button", { name: "Edit project" }));
    await expect(openEditor).toHaveBeenCalledOnce();
    await userEvent.tab();
    await expect(canvas.getByRole("link", { name: "Preview project" })).toHaveFocus();
  },
};

export const NarrowSlot: Story = {
  render: (args) => (
    <div className="w-36">
      <ActionGroup {...args} />
    </div>
  ),
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        ["Inline", <ActionGroup {...args} aria-label="Inline project actions" key="Inline" />],
        [
          "Stacked",
          <ActionGroup
            {...args}
            aria-label="Stacked project actions"
            key="Stacked"
            layout="stacked"
          />,
        ],
        [
          "Narrow slot",
          <ActionGroup
            {...args}
            aria-label="Narrow project actions"
            className="max-w-36"
            key="Narrow slot"
          />,
        ],
        [
          "Button and link",
          <ActionGroup {...args} aria-label="Editor actions" key="Button and link">
            {pairActions}
          </ActionGroup>,
        ],
      ]}
    />
  ),
};
