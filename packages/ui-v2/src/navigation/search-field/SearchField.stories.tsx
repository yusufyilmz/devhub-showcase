import type { Meta, StoryObj } from "@storybook/react-vite";

import { SearchField } from "./SearchField";

const meta = {
  args: { "aria-label": "Search", placeholder: "Search" },
  component: SearchField,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Navigation/Search Field",
} satisfies Meta<typeof SearchField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Filled: Story = {
  args: { onChange: () => {}, onClear: () => {}, value: "Design system" },
};
