import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { MoveButtons, SortableList } from "./SortableList";

const items = [
  { id: "hero", label: "Hero" },
  { id: "services", label: "Services" },
  { id: "gallery", label: "Gallery" },
];
const meta = {
  args: { items, label: "Section order", onChange: () => undefined },
  component: SortableList,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1336-27629",
    },
  },
  title: "UI/Editors/Sortable List",
} satisfies Meta<typeof SortableList>;
export default meta;
type Story = StoryObj<typeof meta>;

function List() {
  const [order, setOrder] = useState(items);
  return (
    <SortableList
      items={order}
      label="Section order"
      onChange={(ids) => setOrder(ids.flatMap((id) => items.filter((item) => item.id === id)))}
    />
  );
}

export const Ready: Story = {
  play: async ({ canvas, userEvent }) => {
    const handle = canvas.getByRole("button", { name: "Reorder Services" });
    const row = handle.closest("li");
    await expect(canvas.getByRole("list").parentElement).toHaveClass("shadow-sm");
    await userEvent.pointer({ keys: "[MouseLeft>]", target: handle });
    await expect(row).toHaveAttribute("data-dragging", "true");
    await expect(row).toHaveClass("data-dragging:shadow-lg");
    await userEvent.keyboard("{Escape}");
    await userEvent.pointer({ keys: "[/MouseLeft]", target: handle });
    await expect(row).not.toHaveAttribute("data-dragging");
    await userEvent.click(canvas.getByRole("button", { name: "Move Services down" }));
    await waitFor(() => expect(handle).toHaveFocus());
    await userEvent.keyboard("{ArrowUp}{ArrowUp}");
    await expect(canvas.getByRole("status")).toHaveTextContent(
      "Services moved to position 1 of 3.",
    );
    await expect(handle).toHaveFocus();
  },
  render: () => (
    <div className="max-w-[343px]">
      <List />
    </div>
  ),
};
export const Single: Story = { args: { items: items.slice(0, 1) } };
export const Empty: Story = { args: { items: [] } };

function TextControls() {
  const [index, setIndex] = useState(1);
  return (
    <div className="flex items-center gap-xs">
      <span>
        Position {index + 1} of {items.length}
      </span>
      <MoveButtons
        count={items.length}
        index={index}
        label={{ down: "Move later", up: "Move earlier" }}
        move={(step) => setIndex(index + step)}
        text
      />
    </div>
  );
}

export const ReorderControls: Story = {
  play: async ({ canvas, userEvent }) => {
    const earlier = canvas.getByRole("button", { name: "Move earlier" });
    await userEvent.click(earlier);
    await expect(earlier).toBeDisabled();
    await expect(canvas.getByText("Position 1 of 3")).toBeVisible();
  },
  render: () => <TextControls />,
};

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ default: meta, Ready, ReorderControls, Single }} />,
};
