import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Button } from "../../actions/button";
import { SitePreview } from "./SitePreview";

const name = "Alex Morgan";
const work = [
  { art: "/examples/atlas-interface.svg", title: "Atlas product interface" },
  { art: "/examples/orbit-brand.svg", title: "Orbit visual identity" },
];

const meta = {
  args: {
    address: "mydevstudio.vercel.app/alexmorgan",
    caption: "Live theme preview",
    cv: (
      <article className="grid gap-md bg-background p-lg text-foreground">
        <div className="grid gap-xs">
          <p className="font-mono text-xs text-primary">Your downloadable CV</p>
          <h2 className="text-2xl font-semibold">{name}</h2>
          <p className="text-sm text-muted-foreground">Product designer</p>
        </div>
        <div className="grid gap-xs">
          <h3 className="font-medium">Experience</h3>
          <p className="text-sm text-muted-foreground">
            Designs accessible tools for creative teams.
          </p>
        </div>
      </article>
    ),
    portfolio: (openCv) => (
      <article className="@container grid gap-lg bg-background p-lg text-foreground">
        <div className="flex items-center justify-between gap-xs text-xs text-muted-foreground">
          <strong className="text-sm text-foreground">am.</strong>
          <span>About · Work · Contact</span>
        </div>
        <div className="grid justify-items-start gap-sm">
          <p className="font-mono text-xs text-muted-foreground">Hello, I’m</p>
          <h2 className="text-3xl font-semibold">{name}.</h2>
          <p className="text-sm text-muted-foreground">Product designer for creative tools.</p>
          <Button onClick={openCv} size="sm" type="button">
            Preview your CV
          </Button>
        </div>
        <div className="grid gap-sm border-t border-border pt-sm">
          <h3 className="font-mono text-xs text-muted-foreground">Selected work</h3>
          <div className="grid grid-cols-2 gap-sm">
            {work.map(({ art, title }) => (
              <figure className="grid min-w-0 content-start gap-xs" key={art}>
                {/* biome-ignore lint/performance/noImgElement: This small local fixture is framework-independent. */}
                <img
                  alt=""
                  className="aspect-[3/2] w-full max-w-[115px] rounded-md @min-[28rem]:max-w-[173px]"
                  height={400}
                  src={art}
                  width={600}
                />
                <figcaption className="text-sm font-medium">{title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </article>
    ),
  },
  component: SitePreview,
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-[640px]">
        <Story />
      </div>
    ),
  ],
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1411-2239",
    },
  },
  tags: ["autodocs"],
  title: "UI/Editors/Site Preview",
} satisfies Meta<typeof SitePreview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Wide: Story = {
  play: async ({ canvas, userEvent }) => {
    const portfolio = canvas.getByRole("tab", { name: "Portfolio" });
    const cv = canvas.getByRole("tab", { name: "CV" });
    await expect(portfolio).toHaveAttribute("aria-selected", "true");
    await userEvent.click(canvas.getByRole("button", { name: "Preview your CV" }));
    await expect(cv).toHaveFocus();
    await expect(cv).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "CV" })).toBeVisible();
    await userEvent.keyboard("{Home}");
    await expect(portfolio).toHaveFocus();
    await expect(canvas.getByRole("tabpanel", { name: "Portfolio" })).toBeVisible();
  },
};

export const CompactPortfolio: Story = { args: { viewport: "compact" } };
export const CompactCv: Story = { args: { defaultView: "cv", viewport: "compact" } };
export const WideCv: Story = { args: { defaultView: "cv" } };
