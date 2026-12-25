import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { StoryGallery } from "../../__mocks__/StoryGallery";
import { ThemeScopeProvider } from "../../theme/providers/theme-scope";
import { PreviewFrame } from "./PreviewFrame";

const meta = {
  args: {
    address: "mystudio.app/your-site",
    children: <p>A live section preview</p>,
    footerNote: "Publishing is separate.",
  },
  component: PreviewFrame,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=864-17254",
    },
  },
  title: "UI/Editors/Preview Frame",
} satisfies Meta<typeof PreviewFrame>;
export default meta;
type Story = StoryObj<typeof meta>;
export const DesktopDraft: Story = {
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-slot="preview-frame"]')).toHaveClass(
      "shadow-lg",
    );
  },
};
export const DesktopLive: Story = { args: { mode: "live" } };
export const PhoneDraft: Story = { args: { device: "phone" } };
export const PhoneLive: Story = {
  args: { device: "phone", mode: "live" },
  decorators: [
    (Story) => (
      <ThemeScopeProvider className="bg-background p-sm text-foreground" mode="dark">
        <Story />
      </ThemeScopeProvider>
    ),
  ],
};

export const AllVariants: Story = {
  render: () => (
    <StoryGallery stories={{ DesktopDraft, DesktopLive, default: meta, PhoneDraft, PhoneLive }} />
  ),
};
