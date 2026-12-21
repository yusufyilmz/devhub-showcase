import type { Meta, StoryObj } from "@storybook/react-vite";

import { HomePage } from "@/features/platform/home/HomePage";

const meta = {
  args: {
    action: { href: "/login", label: "Create your portfolio", signedIn: false },
    createHref: "/studio/sites/new",
  },
  component: HomePage,
  decorators: [(Story) => <Story />],
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "App/Platform/Home/Home Page",
} satisfies Meta<typeof HomePage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Visitor: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("radio", { name: "magenta" }));
    canvasElement.querySelector("#section-library")?.scrollIntoView();
    await canvas.findByRole("searchbox", {}, { timeout: 10000 });
    if (
      !canvasElement.querySelector(
        '#section-library .home-section-frame[data-preview-accent="magenta"]',
      )
    ) {
      throw new Error("The section library should follow the selected preview accent.");
    }
    await userEvent.click(canvas.getByRole("radio", { name: "cyan" }));
  },
};
export const PageForgeUnavailable: Story = { args: { createHref: undefined } };
export const Turkish: Story = { args: { locale: "tr" } };
export const SignedIn: Story = {
  args: {
    action: { href: "/studio", label: "Open your studio", signedIn: true },
    saveLocaleAction: async () => ({ saved: true }),
  },
};
