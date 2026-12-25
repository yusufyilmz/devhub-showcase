import type { Meta, StoryObj } from "@storybook/react-vite";

import { siteFixtures } from "../../__mocks__/site.fixtures";
import { SiteMockup } from "./SiteMockup";

const meta = {
  args: { site: siteFixtures.portfolio },
  component: SiteMockup,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Displays/Site Mockup",
} satisfies Meta<typeof SiteMockup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Portfolio: Story = {};
export const Blog: Story = { args: { site: siteFixtures.blog } };
export const Restaurant: Story = { args: { site: siteFixtures.restaurant } };
export const Services: Story = { args: { site: siteFixtures.services } };
export const Shop: Story = { args: { site: siteFixtures.shop } };
export const Featured: Story = { args: { size: "featured" } };
export const Large: Story = { args: { size: "large" } };

export const Variants: Story = {
  render: (args) => (
    <div className="grid gap-xl">
      {Object.values(siteFixtures).map((site) => (
        <SiteMockup {...args} key={site.kind} site={site} />
      ))}
    </div>
  ),
};
