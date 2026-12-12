import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { ContentText } from "./ContentText";

const meta = {
  args: {
    body: "We start with the people who will use the product. Their goals shape the content, the interactions and the details.",
    closing: "Clear structure leaves room for your story.",
    title: "A considered approach",
  },
  component: ContentText,
  decorators: [
    (Story) => (
      <div className="w-full max-w-[680px]">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Typography/Content Text",
} satisfies Meta<typeof ContentText>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const BodyOnly: Story = {
  args: { closing: undefined, title: undefined },
  play: async ({ canvas, args }) => {
    await expect(canvas.getByText(args.body)).toBeVisible();
    await expect(canvas.queryByText("A considered approach")).toBeNull();
    await expect(canvas.queryByText("Clear structure leaves room for your story.")).toBeNull();
  },
};

export const WithoutTitle: Story = { args: { title: undefined } };
export const WithoutClosing: Story = { args: { closing: undefined } };

export const AllVariants: Story = {
  render: (args) => (
    <VariantGallery
      variants={[
        ["Full text", <ContentText key="full-text" {...args} />],
        ["Body only", <ContentText body={args.body} key="body-only" />],
        ["Without title", <ContentText key="without-title" {...args} title={undefined} />],
        ["Without closing", <ContentText key="without-closing" {...args} closing={undefined} />],
      ]}
      wide
    />
  ),
};
