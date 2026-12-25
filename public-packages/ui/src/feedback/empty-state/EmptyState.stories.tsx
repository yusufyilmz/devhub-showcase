import type { Meta, StoryObj } from "@storybook/react-vite";
import { FolderOpen } from "lucide-react";

import { VariantGallery } from "../../__mocks__/VariantGallery";
import { Button } from "../../actions/button";
import { DecorativeIcon, Inbox } from "../../icons";
import { cn } from "../../styles/cn";
import { EmptyState } from "./EmptyState";

const meta = {
  args: {
    description: "Add a project to start your portfolio.",
    title: "No projects yet",
  },
  component: EmptyState,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Feedback/Empty State",
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TextOnly: Story = {};

export const WithIconAndAction: Story = {
  args: {
    actions: <Button>Add project</Button>,
    icon: <FolderOpen />,
  },
};

export const Default: Story = { ...WithIconAndAction };

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        [
          "Default",
          <EmptyState
            className={cn(
              "w-full items-center rounded-2xl border border-dashed bg-secondary/25 text-center",
            )}
            icon={<DecorativeIcon icon={Inbox} size={24} />}
            key="Default"
            {...args}
          />,
        ],
        ["Title only", <EmptyState key="Title only" title={args.title} />],
        ["Text only", <EmptyState {...args} key="Text only" />],
        ["With icon", <EmptyState {...args} icon={<FolderOpen />} key="With icon" />],
        [
          "With icon and action",
          <EmptyState
            {...args}
            actions={<Button>Add project</Button>}
            icon={<FolderOpen />}
            key="With icon and action"
          />,
        ],
      ]}
    />
  ),
};
