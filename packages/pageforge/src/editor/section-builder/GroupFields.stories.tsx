import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, waitFor, within } from "storybook/test";

import { searchLayouts } from "../../catalog/sections/search-layouts";
import { GroupFields } from "./GroupFields";

const group = searchLayouts([])[0]?.draft.document.content[0];
if (group?.kind !== "group") throw new Error("Missing card group");
const meta = {
  args: { group, refresh: fn() },
  component: GroupFields,
  render: function Workshop(args) {
    const [current, update] = useState(args.group);
    const draft = structuredClone(current);
    return (
      <div className="max-w-xs">
        <GroupFields
          group={draft}
          refresh={() => {
            update(draft);
            args.refresh();
          }}
        />
      </div>
    );
  },
} satisfies Meta<typeof GroupFields>;
export default meta;
type Story = StoryObj<typeof meta>;
export const FilteredCards: Story = {
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const control = canvas.getByRole("combobox", { name: "Card layout" });
    const menu = within(canvasElement.ownerDocument.body);
    for (const name of [
      "Filtered shop grid",
      "Search hero",
      "Searchable listings",
      "Filtered index",
    ]) {
      await userEvent.click(control);
      await userEvent.click(await menu.findByRole("option", { name }));
      await waitFor(() => expect(control).toHaveFocus());
      await expect(control).toHaveTextContent(name);
      await expect(canvas.getByText(/description provides its category/)).toBeVisible();
    }
    await userEvent.click(control);
    await userEvent.click(await menu.findByRole("option", { name: "Cards" }));
    await expect(canvas.queryByText(/description provides its category/)).toBeNull();
    await expect(args.refresh).toHaveBeenCalledTimes(5);
  },
};

export const DeviceOverrides: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const tablet = canvas.getByRole("switch", { name: "Content group · Tablet" });
    tablet.focus();
    await userEvent.keyboard(" ");
    await expect(tablet).not.toBeChecked();
    await userEvent.click(
      canvas.getByRole("button", { name: "Show on all devices · Content group" }),
    );
    await expect(tablet).toBeChecked();
    await expect(args.refresh).toHaveBeenCalledTimes(2);
  },
};
