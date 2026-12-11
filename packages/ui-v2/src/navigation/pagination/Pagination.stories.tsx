import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { Pagination } from "./Pagination";

const meta = {
  args: { page: 1, pageCount: 12 },
  component: Pagination,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Navigation/Pagination",
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Wide: Story = {
  render: (args) => {
    const [page, setPage] = useState(args.page);
    return <Pagination {...args} onPageChange={setPage} page={page} />;
  },
};

export const Narrow: Story = { args: { page: 4, viewport: "narrow" } };
