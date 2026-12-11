import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { DraftItemPicker } from "./DraftItemPicker";

const items = [
  {
    detail: "Homepage · always included",
    id: "home",
    included: true,
    label: "Home",
    required: true,
  },
  { detail: "Dishes and prices", id: "menu", included: true, label: "Menu" },
  { detail: "Enquiry page", id: "private", included: false, label: "Private dining" },
];
const meta = {
  args: { items, label: "Draft pages" },
  component: DraftItemPicker,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1533-6400",
    },
  },
  title: "UI V2/Editors/Draft Item Picker",
} satisfies Meta<typeof DraftItemPicker>;
export default meta;
type Story = StoryObj<typeof meta>;

function Picker() {
  const [entries, setEntries] = useState(items);
  return (
    <DraftItemPicker
      items={entries}
      label="Draft pages"
      onIncludedChange={(id, included) =>
        setEntries((previous) =>
          previous.map((entry) => (entry.id === id ? { ...entry, included } : entry)),
        )
      }
    />
  );
}

export const Selection: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("switch", { name: "Include Home" })).toBeDisabled();
    const optional = canvas.getByRole("switch", { name: "Include Private dining" });
    await userEvent.click(optional);
    await expect(optional).toBeChecked();
  },
  render: () => <Picker />,
};
