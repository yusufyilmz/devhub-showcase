import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Brand } from "../../navigation/brand";
import { LanguageSelector } from "../../navigation/language-selector";
import { ThemeModeSwitch } from "../../navigation/theme-mode-switch";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Footer, FooterPlatform } from "./Footer";
import type { FooterLinkGroup } from "./types";

function link(label: string, external?: boolean) {
  return { external, href: `#${label.toLowerCase().replaceAll(" ", "-")}`, label };
}

function Settings() {
  const [language, setLanguage] = useState("en");
  return (
    <>
      <ThemeModeSwitch defaultValue="system" />
      <LanguageSelector
        onValueChange={setLanguage}
        options={[
          { label: "English", value: "en" },
          { label: "Türkçe", value: "tr" },
        ]}
        value={language}
      />
    </>
  );
}

const publicGroups: FooterLinkGroup[] = [
  { links: [link("Sign in"), link("Plans")], title: "Studio" },
  {
    links: [link("Website examples"), link("Studio features"), link("How it works")],
    title: "Explore",
  },
  {
    links: [link("Common questions"), link("Source on GitHub", true)],
    title: "Resources",
  },
];

const portfolioGroups: FooterLinkGroup[] = [
  {
    links: [
      link("About me"),
      link("Professional Experience"),
      link("Projects & Contributions"),
      link("Skills"),
    ],
    title: "Explore",
  },
  {
    links: [link("Email"), link("Website", true), link("LinkedIn", true), link("GitHub", true)],
    title: "Contact",
  },
];

const meta = {
  args: {
    brand: <Brand href="#" label="mydevstudio." />,
    copyright: "© 2026 MyDevStudio",
    description: "Build something that feels like you, and manage it all in one place.",
    groups: publicGroups,
    navigationLabel: "Footer",
    settings: <Settings />,
  },
  component: Footer,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Layout/Footer",
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The public footer: logo and tagline, three link columns, then copyright and settings. */
export const Default: Story = {};

/** The portfolio footer: initials, Explore and Contact columns and a MyDevStudio invitation. */
export const Portfolio: Story = {
  args: {
    brand: <Brand href="#" initials="YY." kind="portfolio" />,
    copyright: "© 2026 Fictional Person",
    description: "Thoughtfully built. Always evolving.",
    groups: portfolioGroups,
    navigationLabel: "Portfolio footer",
    platform: <FooterPlatform actionHref="/login" />,
  },
};

/** An owner's published footer with a saved link and hidden GitHub contact. */
export const SavedPortfolio: Story = {
  args: {
    brand: undefined,
    copyright: undefined,
    description: undefined,
    explore: [{ href: "#work", label: "Work" }],
    groups: undefined,
    navigationLabel: undefined,
    platform: <FooterPlatform actionHref="/login" />,
    profile: {
      email: "hello@avery.example",
      footer: {
        description: "Independent designer and illustrator.",
        links: [{ href: "https://avery.example/notes", id: "notes", label: "Design notes" }],
      },
      github: "https://github.com/avery-example",
      linkedin: "",
      name: "Avery Quinn",
      website: "https://avery.example",
      websiteFields: { github: false },
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Work" })).toHaveAttribute("href", "#work");
    await expect(canvas.getByRole("link", { name: "Design notes" })).toHaveAttribute(
      "target",
      "_blank",
    );
    await expect(canvas.queryByRole("link", { name: "GitHub" })).toBeNull();
    await expect(canvas.getByRole("link", { name: "Create your website" })).toHaveAttribute(
      "href",
      "/login",
    );
  },
};

/** Phone widths stack the rows, put the settings above the copyright and use two link columns. */
export const Mobile: Story = {
  args: { viewport: "mobile" },
  render: (args) => (
    <div className="w-full max-w-sm">
      <Footer {...args} />
    </div>
  ),
};

export const Variants: Story = {
  parameters: {
    a11y: {
      config: {
        rules: [
          { enabled: false, id: "landmark-no-duplicate-contentinfo" },
          { enabled: false, id: "landmark-unique" },
        ],
      },
    },
  },
  render: (args) => (
    <div className="flex w-full max-w-5xl flex-col gap-xl">
      <Footer {...args} viewport="desktop" />
      <div className="w-full max-w-sm">
        <Footer {...args} viewport="mobile" />
      </div>
    </div>
  ),
};

export const Responsive: Story = { args: { viewport: "responsive" } };

export const AllVariants: Story = {
  render: (args) => (
    <VariantGallery
      variants={[
        [
          "Public · desktop",
          <section aria-label="Public desktop footer" key="Public · desktop">
            <Footer {...args} viewport="desktop" />
          </section>,
        ],
        [
          "Portfolio · desktop",
          <section aria-label="Portfolio desktop footer" key="Portfolio · desktop">
            <Footer {...args} {...Portfolio.args} viewport="desktop" />
          </section>,
        ],
        [
          "Public · mobile",
          <section aria-label="Public mobile footer" className="max-w-sm" key="Public · mobile">
            <Footer {...args} navigationLabel="Public mobile footer links" viewport="mobile" />
          </section>,
        ],
        [
          "Portfolio · mobile",
          <section
            aria-label="Portfolio mobile footer"
            className="max-w-sm"
            key="Portfolio · mobile"
          >
            <Footer
              {...args}
              {...Portfolio.args}
              navigationLabel="Portfolio mobile footer links"
              viewport="mobile"
            />
          </section>,
        ],
      ]}
      wide
    />
  ),
};
