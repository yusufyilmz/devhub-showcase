import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioPreview } from "@mystudio/ui/portfolio-preview";
import { PreviewThemeProvider, SharedPreviewThemeFrame } from "@mystudio/ui/preview-theme";

import { homePortfolioPreview } from "@/lib/platform/home/sections/portfolio-demo";

import {
  HomeCTASection,
  HomeFAQSection,
  HomeHeroSection,
  HomeLibrarySection,
  HomeStudioSection,
  HomeThemeSection,
  HomeWebsitesSection,
} from "./index";

const action = { href: "/login", label: "Create your portfolio", signedIn: false };
const createHref = "/studio/sites/new";

const meta = {
  id: "ui-platform-home-section-home-sections",
  parameters: { layout: "fullscreen" },
  title: "App/Platform/Home/Sections/Home Sections",
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Hero: Story = {
  render: () => (
    <div className="pt-[73px]">
      <HomeHeroSection action={action} createHref={createHref} />
    </div>
  ),
};

export const HeroSignedIn: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: /Create your website/ })).toHaveAttribute(
      "href",
      createHref,
    );
    await expect(canvas.getByRole("link", { name: "Open your studio" })).toBeVisible();
  },
  render: () => (
    <div className="pt-[73px]">
      <HomeHeroSection
        action={{ href: "/studio", label: "Open your studio", signedIn: true }}
        createHref={createHref}
      />
    </div>
  ),
};

export const Websites: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Show example 2/ }));
    await expect(await canvas.findByText("2 / 5")).toBeVisible();
  },
  render: () => (
    <HomeWebsitesSection
      hrefs={{
        portfolio: "/portfolios/examples/maya-chen",
        restaurant: "/studio/sites/templates?starter=restaurant-menu",
      }}
    />
  ),
};

export const Studio: Story = {
  play: async ({ canvas, userEvent }) => {
    const [toggle] = canvas.getAllByRole("button", { name: /details for/ });
    if (!toggle) throw new Error("Missing feature disclosure");
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard("{Escape}");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
  },
  render: () => <HomeStudioSection hrefs={{ pageforge: createHref, studio: action.href }} />,
};

export const ThemeAndLibrary: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("radio", { name: "magenta" }));
    await expect(canvasElement.querySelectorAll('[data-preview-accent="magenta"]')).toHaveLength(2);
  },
  render: () => (
    <PreviewThemeProvider>
      <HomeThemeSection />
      <HomeLibrarySection action={action} count={1}>
        <SharedPreviewThemeFrame className="p-xl">
          <h3>Selected work</h3>
          <p className="text-primary">Design and development</p>
        </SharedPreviewThemeFrame>
      </HomeLibrarySection>
    </PreviewThemeProvider>
  ),
};

export const Preview: Story = {
  render: () => (
    <div className="mx-auto max-w-xl">
      <PortfolioPreview {...homePortfolioPreview} />
    </div>
  ),
};

export const Questions: Story = {
  render: () => <HomeFAQSection />,
};

export const ClosingAction: Story = {
  render: () => <HomeCTASection action={action} createHref={createHref} />,
};
