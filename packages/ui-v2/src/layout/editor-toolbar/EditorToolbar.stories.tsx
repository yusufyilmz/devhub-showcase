import type { Meta, StoryObj } from "@storybook/react-vite";

import { EditorToolbar, editorSaveStatuses } from "./EditorToolbar";

const noop = () => {};

const meta = {
  args: {
    onAddPage: noop,
    onHome: noop,
    onMenu: noop,
    onPreview: noop,
    onSave: noop,
    pageName: "Olive Kitchen",
    status: "draft",
  },
  argTypes: {
    size: { control: "inline-radio", options: ["auto", "compact", "wide"] },
    status: { control: "select", options: [...editorSaveStatuses] },
  },
  component: EditorToolbar,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Layout/EditorToolbar",
} satisfies Meta<typeof EditorToolbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Compact: Story = { args: { size: "compact" } };

export const Wide: Story = { args: { size: "wide" } };

export const Statuses: Story = {
  render: (args) => (
    <div className="grid gap-2">
      {editorSaveStatuses.map((status) => (
        <EditorToolbar {...args} key={status} showPages={false} status={status} />
      ))}
    </div>
  ),
};

export const WithoutPages: Story = { args: { showPages: false } };
