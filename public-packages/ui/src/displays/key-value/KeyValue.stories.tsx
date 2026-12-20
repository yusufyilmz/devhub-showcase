import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { KeyValue } from "./KeyValue";

const meta = {
  args: {
    label: "Published",
    value: "8 December 2026",
  },
  component: KeyValue,
  parameters: { layout: "padded" },
  render: (args) => (
    <dl className="flex flex-wrap gap-xl">
      <KeyValue {...args} />
    </dl>
  ),
  tags: ["autodocs"],
  title: "UI/Displays/Key Value",
} satisfies Meta<typeof KeyValue>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Group: Story = {
  render: () => (
    <dl className="flex flex-wrap gap-xl">
      <KeyValue label="Published" value="8 December 2026" />
      <KeyValue label="Owner" value="Studio owner" />
      <KeyValue label="Status" value="Live" />
    </dl>
  ),
};

export const AllVariants: Story = {
  render: (args) => (
    <VariantGallery
      variants={[
        [
          "Single fact",
          <dl key="single-fact">
            <KeyValue {...args} />
          </dl>,
        ],
        [
          "Grouped facts",
          <dl className="flex flex-wrap gap-xl" key="grouped-facts">
            <KeyValue {...args} />
            <KeyValue label="Owner" value="Studio owner" />
            <KeyValue label="Status" value="Live" />
          </dl>,
        ],
        [
          "Linked value",
          <dl key="linked-value">
            <KeyValue
              label="Project"
              value={
                <a className="text-primary underline" href="#signal">
                  Signal
                </a>
              }
            />
          </dl>,
        ],
      ]}
    />
  ),
};
