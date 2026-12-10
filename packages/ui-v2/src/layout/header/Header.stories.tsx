import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "../../actions/button";
import { Header } from "./Header";

const brand = <span className="text-sm font-semibold text-foreground">Fictional Studio</span>;

const navigation = (
  <nav aria-label="Primary" className="flex min-w-0 items-center gap-xs text-sm text-foreground">
    <a className="rounded-lg px-sm py-xs" href="#examples">
      Examples
    </a>
    <a className="rounded-lg px-sm py-xs" href="#themes">
      Themes
    </a>
    <a className="rounded-lg px-sm py-xs" href="#sections">
      Sections
    </a>
  </nav>
);

const actions = (
  <>
    <Button size="sm" variant="outline">
      Sign in
    </Button>
  </>
);

const meta = {
  args: { actions, leading: brand, navigation },
  component: Header,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Layout/Header",
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="flex w-full max-w-5xl flex-col gap-xl">
      <Header {...args} context="public" viewport="desktop" />
      <Header
        {...args}
        context="studio"
        search={<Button variant="ghost">Search</Button>}
        viewport="desktop"
      />
      <Header {...args} context="portfolio" viewport="desktop" />
      <div className="w-80">
        <Header actions={actions} leading={brand} viewport="mobile" />
      </div>
      <div className="w-72">
        <Header actions={actions} leading={brand} viewport="compact" />
      </div>
    </div>
  ),
};
