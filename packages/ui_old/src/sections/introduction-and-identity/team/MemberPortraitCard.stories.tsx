import type { Meta, StoryObj } from "@storybook/react-vite";

import { MemberPortraitCard } from "./MemberPortraitCard";

const meta = {
  args: {
    bio: "Design and prototyping.",
    initials: "AM",
    name: "Alex Morgan",
    role: "Design lead",
  },
  component: MemberPortraitCard,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-introduction-and-identity-team-member-portrait-card",
  title: "UI Old/Sections/Introduction And Identity/Team/Member Portrait Card",
} satisfies Meta<typeof MemberPortraitCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Static: Story = {};
