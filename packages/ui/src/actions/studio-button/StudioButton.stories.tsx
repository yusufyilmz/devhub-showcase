import type { Meta, StoryObj } from "@storybook/react-vite";

import { StudioButton } from "./StudioButton";

const meta = {
  args: { children: "Save changes" },
  component: StudioButton,
  tags: ["autodocs"],
  title: "UI/Buttons/Studio Button",
} satisfies Meta<typeof StudioButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const Subtle: Story = { args: { variant: "subtle" } };
export const Outline: Story = { args: { variant: "outline" } };
export const Ghost: Story = { args: { variant: "ghost" } };
export const Text: Story = { args: { variant: "text" } };
export const DangerOutline: Story = { args: { colorScheme: "danger", variant: "secondary" } };
export const Loading: Story = { args: { loading: true } };
export const StableLoadingWidth: Story = {
  render: () => (
    <div className="flex flex-wrap gap-md">
      <StudioButton className="min-w-36">Continue</StudioButton>
      <StudioButton className="min-w-36" loading loadingLabel="Working…">
        Continue
      </StudioButton>
    </div>
  ),
};
export const Disabled: Story = { args: { disabled: true } };
export const Link: Story = { args: { fullWidth: true, href: "#destination", variant: "subtle" } };
export const LoadingLink: Story = { args: { href: "#destination", loading: true } };

export const Back: Story = { args: { children: undefined, kind: "back", variant: "outline" } };
export const Home: Story = { args: { children: undefined, kind: "home", variant: "outline" } };
export const Add: Story = { args: { children: undefined, kind: "add" } };
export const DownloadCV: Story = {
  args: { children: undefined, download: "cv.pdf", href: "/cv.pdf", kind: "download" },
};
export const Project: Story = {
  args: { children: "See projects", href: "#projects", kind: "project", variant: "outline" },
};
