import { type ReactNode, useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowUpRight } from "lucide-react";

import { Brand } from "../../navigation/brand";
import { LanguageSelector } from "../../navigation/language-selector";
import { ThemeModeSwitch } from "../../navigation/theme-mode-switch";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Footer } from "./Footer";

type LinkColumn = { heading: string; links: { external?: boolean; label: string }[] };

function ColumnHeading({ children }: { children: ReactNode }) {
  return (
    <span className="text-xs font-semibold tracking-wider text-foreground uppercase">
      {children}
    </span>
  );
}

function FooterLink({ external, label }: { external?: boolean; label: string }) {
  return (
    <a
      className="inline-flex items-center gap-xs text-sm text-muted-foreground transition-colors motion-duration-fast hover:text-foreground"
      href={`#${label.toLowerCase().replaceAll(" ", "-")}`}
    >
      {label}
      {external ? <ArrowUpRight aria-hidden="true" className="size-3.5" /> : null}
    </a>
  );
}

function Columns({
  children,
  columns,
  label,
}: {
  children?: ReactNode;
  columns: LinkColumn[];
  label: string;
}) {
  return (
    <nav
      aria-label={label}
      className="grid w-full max-w-2xl grid-cols-2 gap-x-(--spacing-lg) gap-y-(--spacing-xl) sm:grid-cols-3"
    >
      {columns.map((column) => (
        <div className="flex flex-col gap-md" key={column.heading}>
          <ColumnHeading>{column.heading}</ColumnHeading>
          <ul className="m-0 flex list-none flex-col gap-sm p-0">
            {column.links.map((link) => (
              <li key={link.label}>
                <FooterLink {...link} />
              </li>
            ))}
          </ul>
        </div>
      ))}
      {children}
    </nav>
  );
}

function BrandBlock({ brand, tagline }: { brand: ReactNode; tagline: string }) {
  return (
    <div className="flex max-w-xs flex-col gap-md">
      {brand}
      <p className="m-0 text-sm text-muted-foreground">{tagline}</p>
    </div>
  );
}

/** Portfolio footers invite visitors to build their own site. */
function Promo() {
  return (
    <div className="col-span-2 flex flex-col gap-md sm:col-span-1">
      <Brand href="#" kind="mark" label="mydevstudio home" />
      <p className="m-0 text-sm text-muted-foreground">Build your own website with MyDevStudio.</p>
      <a
        className="inline-flex items-center gap-xs text-sm font-medium text-primary hover:underline"
        href="#create"
      >
        Create your website
        <ArrowUpRight aria-hidden="true" className="size-3.5" />
      </a>
    </div>
  );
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

const publicColumns: LinkColumn[] = [
  { heading: "Studio", links: [{ label: "Sign in" }, { label: "Plans" }] },
  {
    heading: "Explore",
    links: [{ label: "Website examples" }, { label: "Studio features" }, { label: "How it works" }],
  },
  {
    heading: "Resources",
    links: [{ label: "Common questions" }, { external: true, label: "Source on GitHub" }],
  },
];

const portfolioColumns: LinkColumn[] = [
  {
    heading: "Explore",
    links: [
      { label: "About me" },
      { label: "Professional Experience" },
      { label: "Projects & Contributions" },
      { label: "Skills" },
    ],
  },
  {
    heading: "Contact",
    links: [
      { label: "Email" },
      { external: true, label: "Website" },
      { external: true, label: "LinkedIn" },
      { external: true, label: "GitHub" },
    ],
  },
];

const meta = {
  args: {
    brand: (
      <BrandBlock
        brand={<Brand href="#" label="mydevstudio." />}
        tagline="Build something that feels like you, and manage it all in one place."
      />
    ),
    copyright: "© 2026 MyDevStudio",
    navigation: <Columns columns={publicColumns} label="Footer" />,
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
    brand: (
      <BrandBlock
        brand={<Brand href="#" initials="YY." kind="portfolio" />}
        tagline="Thoughtfully built. Always evolving."
      />
    ),
    copyright: "© 2026 Fictional Person",
    navigation: (
      <Columns columns={portfolioColumns} label="Portfolio footer">
        <Promo />
      </Columns>
    ),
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
            <Footer
              {...args}
              navigation={<Columns columns={publicColumns} label="Public mobile footer links" />}
              viewport="mobile"
            />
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
              navigation={
                <Columns columns={portfolioColumns} label="Portfolio mobile footer links">
                  <Promo />
                </Columns>
              }
              viewport="mobile"
            />
          </section>,
        ],
      ]}
      wide
    />
  ),
};
