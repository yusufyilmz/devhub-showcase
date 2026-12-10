import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowUpRight } from "lucide-react";

import { Button } from "../../actions/button";
import { MenuItems } from "../../navigation/menu-items";
import { Wordmark } from "../../navigation/wordmark";
import { Header } from "./Header";

const brand = <Wordmark initials="Fictional Studio" />;

const navigation = (
  <MenuItems
    aria-label="Primary"
    items={[
      { active: true, href: "#examples", label: "Examples" },
      { href: "#themes", label: "Themes" },
      { href: "#sections", label: "Sections" },
    ]}
  />
);

const actions = (
  <Button variant="outline">
    My studio
    <ArrowUpRight aria-hidden="true" />
  </Button>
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
