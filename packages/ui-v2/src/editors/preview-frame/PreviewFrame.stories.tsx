import type { Meta, StoryObj } from "@storybook/react-vite";

import { ThemeScope } from "../../theme/theme-scope";
import { PreviewFrame } from "./PreviewFrame";

const meta = {
  args: {
    address: "mydevstudio.app/your-site",
    children: <p>A live section preview</p>,
    footerNote: "Publishing is separate.",
  },
  component: PreviewFrame,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=864-17254",
    },
  },
  title: "UI V2/Editors/Preview Frame",
} satisfies Meta<typeof PreviewFrame>;
export default meta;
type Story = StoryObj<typeof meta>;
export const DesktopDraft: Story = {};
export const DesktopLive: Story = { args: { mode: "live" } };
export const PhoneDraft: Story = { args: { device: "phone" } };
export const PhoneLive: Story = {
  args: { device: "phone", mode: "live" },
  decorators: [
    (Story) => (
      <ThemeScope className="bg-background p-sm text-foreground" mode="dark">
        <Story />
      </ThemeScope>
    ),
  ],
};
