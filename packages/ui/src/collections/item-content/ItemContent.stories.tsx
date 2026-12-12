import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { ItemContent } from "./ItemContent";

const meta = {
  args: {
    body: "A concise description of the work, approach and outcome.",
    period: "2025 — present",
    value: "Design systems",
  },
  component: ItemContent,
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="max-w-md">
      <ItemContent {...args} />
    </div>
  ),
  tags: ["autodocs"],
  title: "UI/Collections/Item Content",
} satisfies Meta<typeof ItemContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Summary: Story = {};

export const WithDetails: Story = {
  args: {
    details: ["Component library for three product teams", "Documented in Storybook"],
    href: "https://example.com/case-study",
    linkLabel: "Open original",
  },
};

export const Quote: Story = {
  args: {
    body: "The handover was clear and the team kept shipping.\n\nWe reused the system across every new screen.",
    quote: true,
    value: "Client feedback",
  },
};

export const MetadataHidden: Story = {
  args: { period: undefined, value: undefined },
};

export const Default: Story = { ...WithDetails };

export const AllVariants: Story = {
  render: () => (
    <VariantGallery
      variants={[
        ["Summary", <ItemContent key="summary" {...meta.args} />],
        [
          "With details and link",
          <ItemContent key="with-details-and-link" {...meta.args} {...WithDetails.args} />,
        ],
        ["Quote", <ItemContent key="quote" {...meta.args} {...Quote.args} />],
        ["Metadata hidden", <ItemContent body={meta.args.body} key="metadata-hidden" />],
      ]}
    />
  ),
};
