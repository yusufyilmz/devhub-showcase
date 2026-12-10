import type { Meta, StoryObj } from "@storybook/react-vite";
import { FileText } from "lucide-react";

import { NavDocuments } from "./NavDocuments";

const meta = {
  args: {
    items: [
      { href: "#brief", icon: <FileText />, name: "Project brief" },
      { href: "#notes", icon: <FileText />, name: "Design notes" },
      { href: "#plan", icon: <FileText />, name: "Delivery plan" },
    ],
    more: { href: "#documents" },
  },
  component: NavDocuments,
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Navigation/NavDocuments",
} satisfies Meta<typeof NavDocuments>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
