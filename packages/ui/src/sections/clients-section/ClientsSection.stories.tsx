import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { ClientsSection } from "./ClientsSection";

const meta = {
  args: sectionStory("clients"),
  component: ClientsSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Sections/Clients Section",
} satisfies Meta<typeof ClientsSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: sectionStory("clients", "compact") };
export const Empty: Story = { args: sectionStory("clients", "empty") };
