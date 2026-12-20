import { useId } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { SkipLink } from "./SkipLink";

const meta = {
  args: { href: "#main-content" },
  component: SkipLink,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Navigation/Skip Link",
} satisfies Meta<typeof SkipLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole("link", { name: "Skip to content" });
    await userEvent.tab();
    await expect(link).toHaveFocus();
    await expect(link.offsetWidth).toBeGreaterThanOrEqual(180);
    await expect(link.offsetHeight).toBeGreaterThanOrEqual(44);
  },
};

function SkipLinkExample({ label }: { label?: string }) {
  const id = useId();
  return (
    <div className="relative min-h-24 transform-gpu rounded-lg border border-border p-md pt-12">
      <SkipLink className="focus:absolute" href={`#${id}`}>
        {label}
      </SkipLink>
      <div id={id} tabIndex={-1}>
        Destination content
      </div>
    </div>
  );
}

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        ["Default label · focus with Tab", <SkipLinkExample key="default-label-focus-with-tab" />],
        [
          "Custom label · focus with Tab",
          <SkipLinkExample key="custom-label-focus-with-tab" label="Skip to project details" />,
        ],
      ]}
    />
  ),
};
