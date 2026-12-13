import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { SocialLinkRow } from "./SocialLinkRow";

const meta = {
  args: {
    body: "Case studies and selected commissions.",
    domain: "example.com/portfolio",
    href: "https://example.com/portfolio",
    initial: "P",
    title: "Portfolio",
  },
  component: SocialLinkRow,
  decorators: [
    (Story, { args }) => (
      <div style={{ maxWidth: args.layout === "narrow" ? 335 : 744, width: "100%" }}>
        <Story />
      </div>
    ),
  ],
  globals: { brand: "default", mode: "light", theme: "platform" },
  id: "ui-old-sections-social-link-row",
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI Old/Sections/Contact And Conversion/Social Links/Social Link Row",
} satisfies Meta<typeof SocialLinkRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Wide: Story = {
  play: async ({ canvas, args }) => {
    await expect(canvas.getByRole("link", { name: /Portfolio/ })).toHaveAttribute(
      "href",
      args.href,
    );
  },
};

export const Narrow: Story = { ...Wide, args: { layout: "narrow" } };

export const WideHover: Story = {
  ...Wide,
  decorators: [
    (Story) => (
      <div data-social-link-preview="hover">
        <Story />
      </div>
    ),
  ],
};

export const NarrowHover: Story = { ...WideHover, args: { layout: "narrow" } };

export const WideFocus: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("link", { name: /Portfolio/ })).toHaveFocus();
  },
};

export const NarrowFocus: Story = { ...WideFocus, args: { layout: "narrow" } };
