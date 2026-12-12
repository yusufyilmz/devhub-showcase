import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Avatar } from "./Avatar";

const avatarSizes = ["sm", "default", "lg", "profile", "profile-lg"] as const;

const meta = {
  args: { initials: "AL", showBadge: true, size: "default" },
  argTypes: {
    size: { control: "select", options: avatarSizes },
  },
  component: Avatar,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Feedback/Avatar",
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-md">
      <Avatar initials="AL" showBadge size="sm" />
      <Avatar initials="AL" showBadge />
      <Avatar initials="AL" showBadge size="lg" />
      <Avatar initials="AL" showBadge size="profile" />
      <Avatar initials="AL" showBadge size="profile-lg" />
    </div>
  ),
};

const portrait =
  "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%23b7cfe0'/%3E%3Ccircle cx='20' cy='16' r='7' fill='%236b8aa3'/%3E%3Cpath d='M6 40c2-10 9-14 14-14s12 4 14 14z' fill='%236b8aa3'/%3E%3C/svg%3E";

export const Image: Story = {
  args: { alt: "Ada Lovelace", src: portrait },
};

export const Appearances: Story = {
  play: async ({ canvasElement }) => {
    const avatars = canvasElement.querySelectorAll('[data-slot="avatar"]');
    await expect(avatars).toHaveLength(10);
    for (const avatar of avatars) {
      await expect(getComputedStyle(avatar).boxShadow).toContain("0px 2px 4px");
    }
  },
  render: () => (
    <div className="flex flex-wrap items-center gap-md">
      {avatarSizes.map((size) => (
        <div className="flex flex-wrap items-center gap-s" key={size}>
          <Avatar initials="AL" size={size} />
          <Avatar alt="" initials="AL" size={size} src={portrait} />
        </div>
      ))}
    </div>
  ),
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        ...avatarSizes.map(
          (size) =>
            [
              `Size · ${size}`,
              <Avatar alt="Ada Lovelace" initials="AL" key={`Size · ${size}`} size={size} />,
            ] as const,
        ),
        ["Image", <Avatar alt="Ada Lovelace" initials="AL" key="Image" src={portrait} />],
        [
          "Initials with presence badge",
          <div className="flex flex-wrap items-center gap-sm" key="Initials with presence badge">
            <Avatar initials="AL" showBadge />
            <span className="text-sm">Ada Lovelace · Online</span>
          </div>,
        ],
        [
          "Image with presence badge",
          <div className="flex flex-wrap items-center gap-sm" key="Image with presence badge">
            <Avatar initials="AL" showBadge src={portrait} />
            <span className="text-sm">Ada Lovelace · Online</span>
          </div>,
        ],
      ]}
    />
  ),
};
