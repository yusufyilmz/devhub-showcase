import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { ShopItemsSection } from "./ShopItemsSection";

const meta = {
  args: sectionStory("shop-items"),
  component: ShopItemsSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Shop Items Section",
} satisfies Meta<typeof ShopItemsSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("shop-items", "compact") };
export const Empty: Story = { args: sectionStory("shop-items", "empty") };
