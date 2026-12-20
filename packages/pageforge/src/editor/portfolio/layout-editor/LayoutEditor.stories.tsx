import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { profile } from "@internal/types";

import { LayoutEditor } from "./LayoutEditor";

const meta = {
  args: { onChange: fn(), profile },
  component: LayoutEditor,
  tags: ["autodocs"],
  title: "Studio/layout-editor/LayoutEditor",
} satisfies Meta<typeof LayoutEditor>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Designer", { exact: true }));
    await expect(args.onChange).toHaveBeenCalledWith(
      expect.objectContaining({ portfolioType: "designer" }),
    );
  },
};

const links = [
  { href: "https://example.com/projects", id: "projects", label: "Projects" },
  { href: "https://example.com/writing", id: "writing", label: "Writing" },
];

export const FooterLinks: Story = {
  args: { profile: { ...profile, footer: { description: "My work", links } } },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Move Writing up" }));
    await expect(args.onChange).toHaveBeenCalledWith({
      ...args.profile,
      footer: { description: "My work", links: [links[1], links[0]] },
    });
  },
};
