import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Pagination, type PaginationProps } from "./Pagination";

const meta = {
  args: { page: 1, pageCount: 12 },
  component: Pagination,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Navigation/Pagination",
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Wide: Story = {
  render: (args) => <PaginationExample {...args} />,
};

export const Narrow: Story = { args: { page: 4, viewport: "narrow" } };

function PaginationExample(args: PaginationProps) {
  const [page, setPage] = useState(args.page);
  return <Pagination {...args} onPageChange={setPage} page={page} />;
}

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        ["Wide", <PaginationExample key="wide" {...args} aria-label="Wide pagination" />],
        [
          "Narrow",
          <PaginationExample
            key="narrow"
            {...args}
            aria-label="Narrow pagination"
            page={4}
            viewport="narrow"
          />,
        ],
      ]}
      wide
    />
  ),
};
