import type { Meta, StoryObj } from "@storybook/react-vite";

import { StoryGallery } from "../../__mocks__/StoryGallery";
import { SectionFrame } from "./SectionFrame";

const meta = {
  args: {
    children: <p>Readers can now reserve a book from the library catalogue.</p>,
    heading: <h2 id="research-heading">Library research</h2>,
    id: "research",
  },
  component: SectionFrame,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Sections/Core/Section Frame",
} satisfies Meta<typeof SectionFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Reading: Story = { args: { surface: "muted", width: "reading" } };
export const Glow: Story = { args: { backgroundEffect: "glow", surface: "card" } };
export const FullWidth: Story = { args: { width: "bleed" } };

export const AllVariants: Story = {
  render: () => (
    <StoryGallery stories={{ Default, default: meta, FullWidth, Glow, Reading }} wide />
  ),
};
