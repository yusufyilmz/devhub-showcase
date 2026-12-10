import type { ReactNode } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowUpRight } from "lucide-react";

import { Brand } from "../../navigation/brand";
import { LanguageSwitch } from "../../navigation/language-switch";
import { ThemeModeSwitch } from "../../navigation/theme-mode-switch";
import { Footer } from "./Footer";

type LinkColumn = { heading: string; links: { external?: boolean; label: string }[] };

function Columns({ columns, label }: { columns: LinkColumn[]; label: string }) {
  return (
    <nav aria-label={label} className="grid grid-cols-2 gap-lg sm:grid-cols-3">
      {columns.map((column) => (
        <div className="flex flex-col gap-sm" key={column.heading}>
          <span className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
            {column.heading}
          </span>
          <ul className="flex flex-col gap-xs text-sm">
            {column.links.map((link) => (
              <li key={link.label}>
                <a
                  className="inline-flex items-center gap-1 text-foreground hover:text-primary"
                  href={`#${link.label.toLowerCase().replaceAll(" ", "-")}`}
                >
                  {link.label}
                  {link.external ? <ArrowUpRight aria-hidden="true" className="size-3.5" /> : null}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function BrandBlock({ brand, tagline }: { brand: ReactNode; tagline: string }) {
  return (
    <div className="flex max-w-xs flex-col gap-sm">
      {brand}
      <span className="text-sm text-muted-foreground">{tagline}</span>
    </div>
  );
}

const studioColumns: LinkColumn[] = [
  { heading: "Studio", links: [{ label: "Start" }, { label: "Plans" }] },
  {
    heading: "Explore",
    links: [{ label: "Website examples" }, { label: "Studio features" }, { label: "How it works" }],
  },
  {
    heading: "Resources",
    links: [{ label: "Common questions" }, { external: true, label: "Sources on GitHub" }],
  },
];

const portfolioColumns: LinkColumn[] = [
  {
    heading: "Explore",
    links: [
      { label: "About me" },
      { label: "Professional experience" },
      { label: "Projects and contributions" },
      { label: "Skills" },
    ],
  },
  {
    heading: "Contact",
    links: [
      { label: "Email" },
      { external: true, label: "LinkedIn" },
      { external: true, label: "GitHub" },
    ],
  },
];

const settings = (
  <>
    <ThemeModeSwitch defaultValue="light" />
    <LanguageSwitch defaultValue="en" />
  </>
);

const meta = {
  args: {
    brand: (
      <BrandBlock
        brand={<Brand href="#" label="mydevstudio." />}
        tagline="Build a site that feels like you, and manage it all in one place."
      />
    ),
    copyright: "© 2026 Fictional Studio",
    navigation: <Columns columns={studioColumns} label="Footer" />,
    settings,
  },
  component: Footer,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Layout/Footer",
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The Studio footer from Figma: brand, three link columns, theme and language controls. */
export const Default: Story = {};

/** The portfolio footer: initials mark, Explore and Contact columns. */
export const Portfolio: Story = {
  args: {
    brand: (
      <BrandBlock
        brand={<Brand href="#" initials="YY." kind="portfolio" />}
        tagline="Thoughtfully built, always evolving."
      />
    ),
    copyright: "© 2026 Fictional Person",
    navigation: <Columns columns={portfolioColumns} label="Portfolio footer" />,
  },
};

export const Mobile: Story = {
  args: { viewport: "mobile" },
  render: (args) => (
    <div className="w-full max-w-sm">
      <Footer {...args} />
    </div>
  ),
};

export const Variants: Story = {
  render: (args) => (
    <div className="flex w-full max-w-5xl flex-col gap-xl">
      <Footer {...args} viewport="desktop" />
      <div className="w-full max-w-sm">
        <Footer {...args} viewport="mobile" />
      </div>
    </div>
  ),
};
