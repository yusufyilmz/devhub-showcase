import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { SortableList } from "./SortableList";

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
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-27629",
    },
  },
  title: "UI V2/Editors/Sortable List",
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
    handle.focus();
    await userEvent.keyboard("{ArrowUp}");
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
