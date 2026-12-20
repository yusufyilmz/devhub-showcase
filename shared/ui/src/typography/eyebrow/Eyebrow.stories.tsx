import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Eyebrow } from "./Eyebrow";

const meta = {
  args: { children: "Selected work" },
  component: Eyebrow,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Typography/Eyebrow",
} satisfies Meta<typeof Eyebrow>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Inline: Story = { args: { as: "span" } };

export const AllVariants: Story = {
  render: ({ children }) => (
    <VariantGallery
      variants={[
        ["Block", <Eyebrow key="block">{children}</Eyebrow>],
        [
          "Inline",
          <Eyebrow as="span" key="inline">
            {children}
          </Eyebrow>,
        ],
      ]}
    />
  ),
};
