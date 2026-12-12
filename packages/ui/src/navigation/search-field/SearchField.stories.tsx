import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { SearchField } from "./SearchField";

const meta = {
  args: { "aria-label": "Search", placeholder: "Search" },
  component: SearchField,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Navigation/Search Field",
} satisfies Meta<typeof SearchField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Filled: Story = {
  args: { onChange: () => {}, onClear: () => {}, value: "Design system" },
};

export const ClearSearch: Story = {
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole("searchbox", { name: "Search templates" });
    await userEvent.type(field, "Services");
    await userEvent.click(canvas.getByRole("button", { name: "Clear search" }));
    await expect(field).toHaveValue("");
    await expect(canvas.queryByRole("button", { name: "Clear search" })).toBeNull();
  },
  render: () => <SearchExample label="Search templates" />,
};

function SearchExample({ label, initialValue = "" }: { label: string; initialValue?: string }) {
  const [value, setValue] = useState(initialValue);
  return (
    <SearchField
      aria-label={label}
      onChange={(event) => setValue(event.target.value)}
      onClear={() => setValue("")}
      placeholder="Search"
      value={value}
    />
  );
}

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        ["Empty", <SearchExample key="empty" label="Search components" />],
        [
          "Filled with clear action",
          <SearchExample
            initialValue="Design system"
            key="filled-with-clear-action"
            label="Search patterns"
          />,
        ],
        ["Disabled", <SearchField key="disabled" {...args} aria-label="Search themes" disabled />],
      ]}
    />
  ),
};
