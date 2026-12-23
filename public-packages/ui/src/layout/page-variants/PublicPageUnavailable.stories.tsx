import type { Meta, StoryObj } from "@storybook/react-vite";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { PublicPageUnavailable } from "./PublicPageUnavailable";

const meta = {
  args: { locale: "en", signInHref: "/login" },
  component: PublicPageUnavailable,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=676-19817",
    },
    layout: "fullscreen",
    pageCanvas: true,
  },
  tags: ["autodocs"],
  title: "UI/Layout/Page Variants/Public Page Unavailable",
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

export const Turkish: Story = {
  args: {
    homeHref: "/tr",
    labels: {
      eyebrow: "Sayfa kullanılamıyor",
      goHome: "Ana sayfaya git",
      message:
        "Bu sayfa size aitse görünürlüğünü kontrol etmek için giriş yapın. MyStudio ana sayfasına da dönebilirsiniz.",
      signIn: "Sayfa sahibi girişi",
      title: "Bu sayfa şu anda kullanılamıyor.",
    },
    locale: "tr",
  },
};

export const CustomHost: Story = {
  args: {
    homeHref: "https://studio.example.test/",
    signInHref: "https://studio.example.test/login",
  },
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

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => <StoryGallery stories={{ CustomHost, default: meta, Recovery, Turkish }} wide />,
};
