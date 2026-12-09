import type { Meta, StoryObj } from "@storybook/react-vite";

import { PublicPageUnavailable } from "./PublicPageUnavailable";

const meta = {
  args: { locale: "en" },
  component: PublicPageUnavailable,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=676-19817",
    },
    layout: "fullscreen",
    pageCanvas: true,
  },
  tags: ["autodocs"],
  title: "Apps/My Dev Studio/Views/Not Found/Public Page Unavailable",
} satisfies Meta<typeof PublicPageUnavailable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Recovery: Story = {
  play: async ({ canvas, userEvent }) => {
    const home = canvas.getByRole("link", { name: "Go to homepage" });
    const signIn = canvas.getByRole("link", { name: "Owner sign in" });

    await canvas.findByRole("heading", { level: 1, name: "This page isn’t available." });
    if (home.getAttribute("href") !== "/" || signIn.getAttribute("href") !== "/login") {
      throw new Error("Recovery must offer the homepage and the owner sign-in route.");
    }
    await userEvent.tab();
    if (document.activeElement !== home)
      throw new Error("The homepage link must receive focus first.");
    await userEvent.tab();
    if (document.activeElement !== signIn)
      throw new Error("The owner sign-in link must receive focus second.");
  },
};

export const Turkish: Story = { args: { locale: "tr" } };

export const CustomHost: Story = {
  args: { platformOrigin: "https://studio.example.test" },
  play: async ({ canvas }) => {
    const home = canvas.getByRole("link", { name: "Go to homepage" });
    const signIn = canvas.getByRole("link", { name: "Owner sign in" });
    if (
      home.getAttribute("href") !== "https://studio.example.test/" ||
      signIn.getAttribute("href") !== "https://studio.example.test/login"
    ) {
      throw new Error("Custom-site recovery links must use the platform origin.");
    }
  },
};
