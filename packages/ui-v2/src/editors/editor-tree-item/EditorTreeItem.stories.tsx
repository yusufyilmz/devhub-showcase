import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { Eye, GripVertical } from "lucide-react";
import { expect } from "storybook/test";

import { EditorTreeItem } from "./EditorTreeItem";

const meta = {
  args: { detail: "Section · content block", title: "Services" },
  component: EditorTreeItem,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=863-16828",
    },
  },
  title: "UI V2/Editors/Editor Tree Item",
} satisfies Meta<typeof EditorTreeItem>;
export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: /Keyboard focus/ })).toHaveFocus();
  },
  render: (args) => (
    <div className="grid max-w-sm gap-s">
      <EditorTreeItem {...args} title="Default" />
      <EditorTreeItem {...args} selected title="Selected" />
      <EditorTreeItem {...args} hidden title="Hidden" />
      <EditorTreeItem {...args} locked selected title="Selected and locked" />
      <EditorTreeItem
        {...args}
        dragging
        handle={<GripVertical aria-hidden="true" />}
        title="Dragging"
      />
      <EditorTreeItem {...args} onSelect={() => undefined} title="Keyboard focus" />
    </div>
  ),
};

function ControlledRow() {
  const [selected, setSelected] = useState(false);
  const [hidden, setHidden] = useState(false);
  return (
    <EditorTreeItem
      action={{
        icon: <Eye />,
        label: hidden ? "Show Services" : "Hide Services",
        onClick: () => setHidden(!hidden),
      }}
      hidden={hidden}
      onSelect={() => setSelected(!selected)}
      selected={selected}
      title="Services"
    />
  );
}

export const IndependentState: Story = {
  play: async ({ canvas, userEvent }) => {
    const row = canvas.getByRole("button", { name: "Services" });
    await userEvent.click(row);
    await userEvent.click(canvas.getByRole("button", { name: "Hide Services" }));
    await expect(row).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByText("Hidden")).toBeInTheDocument();
  },
  render: () => <ControlledRow />,
};
