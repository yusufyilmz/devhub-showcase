import type { Meta, StoryObj } from "@storybook/react-vite";

import { StoryGallery } from "../../__mocks__/StoryGallery";
import { PortfolioSection } from "./PortfolioSection";

const meta = {
  args: {
    children: <p>We redesigned the library catalogue around how readers look for books.</p>,
    sectionId: "featured-projects",
    subtitle: "Access to public services",
    title: "Library research",
  },
  component: PortfolioSection,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Sections/Core/Portfolio Section",
} satisfies Meta<typeof PortfolioSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const CustomEyebrow: Story = { args: { eyebrow: "Case studies", subtitle: undefined } };

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ CustomEyebrow, Default, default: meta }} wide />,
};
