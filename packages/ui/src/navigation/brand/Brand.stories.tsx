import type { Meta, StoryObj } from "@storybook/react-vite";

import { Brand } from "./Brand";
import { Wordmark } from "./Wordmark";

const meta = { args: { href: "#home" }, component: Brand } satisfies Meta<typeof Brand>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Platform: Story = {};
export const Mark: Story = { args: { kind: "mark", label: "Home" } };
export const Portfolio: Story = { args: { initials: "AQ.", kind: "portfolio" } };

export const AllVariants: Story = {
  render: ({ href }) => (
    <div className="flex flex-wrap items-center gap-lg">
      <Brand href={href} />
      <Brand href={href} initials="AQ." kind="portfolio" />
      <Brand href={href} kind="mark" label="Home" />
    </div>
  ),
};
export const WordmarkMedium: Story = { render: () => <Wordmark size="md" /> };
export const WordmarkLarge: Story = { render: () => <Wordmark size="lg" /> };
export const WordmarkAllVariants: Story = {
  render: () => (
    <div className="flex items-center gap-lg">
      <Wordmark size="md" />
      <Wordmark size="lg" />
    </div>
  ),
};
