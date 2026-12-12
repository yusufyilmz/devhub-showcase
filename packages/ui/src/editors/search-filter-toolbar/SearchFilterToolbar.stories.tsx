import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { SearchFilterToolbar } from "./SearchFilterToolbar";

const meta = {
  args: {
    categories: ["All", "Content", "Media"],
    onCategoryChange: fn(),
    onQueryChange: fn(),
    query: "",
    selectedCategory: "All",
  },
  component: SearchFilterToolbar,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=868-18268",
    },
  },
  title: "UI/Editors/Search Filter Toolbar",
} satisfies Meta<typeof SearchFilterToolbar>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Idle: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Media" }));
    await expect(args.onCategoryChange).toHaveBeenCalledWith("Media");
  },
};
export const SearchOnly: Story = {
  args: { categories: undefined, selectedCategory: undefined },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.queryByRole("group", { name: "Categories" })).toBeNull();
    await expect(canvas.queryByRole("status")).toBeNull();
    await userEvent.type(canvas.getByRole("searchbox", { name: "Search" }), "a");
    await expect(args.onQueryChange).toHaveBeenCalledWith("a");
  },
};
export const Filtered: Story = {
  args: {
    onReset: fn(),
    query: "gallery",
    resultCount: 1,
    selectedCategory: "Media",
  },
};
export const Loading: Story = { args: { loading: true } };
export const Compact: Story = {
  render: (args) => (
    <div className="grid max-w-[343px] gap-sm">
      <SearchFilterToolbar {...args} layout="compact" resultCount={24} />
      <SearchFilterToolbar {...args} {...Filtered.args} layout="compact" />
      <SearchFilterToolbar {...args} {...Loading.args} layout="compact" />
    </div>
  ),
};
