import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { Button } from "../../actions/button";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Cover } from "./Cover";

const meta = {
  args: {
    coverSrc: "/examples/blog-cover.svg",
    name: "Alex Rivera",
    onChangeCover: fn(),
    viewer: "owner",
    viewport: "desktop",
  },
  component: Cover,
  parameters: { layout: "padded" },
  render: (args) => (
    <div
      className={
        args.viewport === "mobile"
          ? "max-w-[23.4375rem]"
          : args.viewport === "tablet"
            ? "max-w-3xl"
            : "max-w-[62rem]"
      }
    >
      <Cover {...args} />
    </div>
  ),
  tags: ["autodocs"],
  title: "UI/Displays/Cover",
} satisfies Meta<typeof Cover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const change = canvas.getByRole("button", { name: "Change cover" });
    await expect(change.getBoundingClientRect().height).toBe(32);
  },
};

const checkMobileCover: NonNullable<Story["play"]> = async ({ canvas }) => {
  const heading = canvas.getByRole("heading");
  const root = heading.closest('[data-slot="cover"]');
  if (!root?.parentElement) throw new Error("Missing Cover or container");
  const frame = root.getBoundingClientRect();
  const name = heading.getBoundingClientRect();
  const action = canvas.getByRole("button").getBoundingClientRect();
  await expect(root).toHaveAttribute("data-viewport", "mobile");
  await expect(root.clientWidth).toBeLessThanOrEqual(root.parentElement.clientWidth);
  await expect(Math.abs(name.x + name.width / 2 - frame.x - frame.width / 2)).toBeLessThan(1);
  await expect(frame.height).toBeGreaterThanOrEqual(374);
  await expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
  await expect(action.left).toBeGreaterThanOrEqual(frame.left);
  await expect(action.right).toBeLessThanOrEqual(frame.right);
  await expect(action.bottom).toBeLessThanOrEqual(frame.bottom);
};

export const Mobile: Story = {
  args: { coverSrc: undefined, viewport: "mobile" },
  play: checkMobileCover,
};

export const Visitor: Story = {
  args: {
    actions: <Button variant="default">Add friend</Button>,
    onChangeCover: undefined,
    viewer: "visitor",
  },
};

export const MobileVisitor: Story = {
  args: { ...Visitor.args, viewport: "mobile" },
  play: checkMobileCover,
};

export const Variants: Story = {
  render: (args) => (
    <div className="grid max-w-5xl gap-xl">
      {(["desktop", "tablet", "mobile"] as const).map((viewport) => (
        <Cover {...args} key={viewport} viewport={viewport} />
      ))}
    </div>
  ),
};

export const Interaction: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Change cover" }));
    await expect(args.onChangeCover).toHaveBeenCalledOnce();
  },
};

export const Tablet: Story = { args: { coverSrc: undefined, viewport: "tablet" } };

export const WithoutCover: Story = { args: { coverSrc: undefined } };

export const AllVariants: Story = {
  render: (args) => (
    <VariantGallery
      variants={[
        ["Desktop", <Cover key="desktop" {...args} viewport="desktop" />],
        ["Tablet", <Cover key="tablet" {...args} viewport="tablet" />],
        ["Mobile", <Cover key="mobile" {...args} viewport="mobile" />],
        ["Desktop visitor", <Cover key="visitor" {...args} {...Visitor.args} />],
        [
          "Tablet visitor",
          <Cover key="tablet-visitor" {...args} {...Visitor.args} viewport="tablet" />,
        ],
        [
          "Mobile visitor",
          <Cover key="mobile-visitor" {...args} {...Visitor.args} viewport="mobile" />,
        ],
        ["Without cover", <Cover key="without-cover" {...args} coverSrc={undefined} />],
      ]}
      wide
    />
  ),
};
