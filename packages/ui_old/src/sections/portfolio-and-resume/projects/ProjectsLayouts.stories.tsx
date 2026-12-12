// biome-ignore-all lint/performance/noImgElement: This story renders original Figma artwork exported for its variants.
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { ProjectsLayouts } from "./ProjectsLayouts";

const meta = {
  component: ProjectsLayouts,
  id: "ui-old-sections-portfolio-resume-projects-projectslayouts",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1022-6423",
    },
    layout: "fullscreen",
    pageCanvas: true,
  },
  title: "UI Old/Sections/Portfolio And Resume/Projects/Projects Layouts",
} satisfies Meta<typeof ProjectsLayouts>;
export default meta;
type Story = StoryObj<typeof meta>;
export const FeaturedAndAsymmetric: Story = {
  args: {
    layout: "featured-and-asymmetric",
    projects: [
      {
        artwork: (
          <picture>
            <source
              media="(max-width: 40rem)"
              srcSet={new URL("./artwork/art-pf-app1.svg?no-inline", import.meta.url).href}
            />
            <img alt="" src={new URL("./artwork/art-pf-app.svg?no-inline", import.meta.url).href} />
          </picture>
        ),
        detail: "App · 2026",
        id: "0",
        title: "Wayfinder, a walking companion",
      },
      {
        artwork: (
          <picture>
            <source
              media="(max-width: 40rem)"
              srcSet={new URL("./artwork/art-pf-posters1.svg?no-inline", import.meta.url).href}
            />
            <img
              alt=""
              src={new URL("./artwork/art-pf-posters.svg?no-inline", import.meta.url).href}
            />
          </picture>
        ),
        detail: "Print · 2025",
        id: "1",
        title: "Night Programme",
      },
      {
        artwork: (
          <picture>
            <source
              media="(max-width: 40rem)"
              srcSet={new URL("./artwork/art-pf-dashboard1.svg?no-inline", import.meta.url).href}
            />
            <img
              alt=""
              src={new URL("./artwork/art-pf-dashboard.svg?no-inline", import.meta.url).href}
            />
          </picture>
        ),
        detail: "Web · 2025",
        id: "2",
        title: "Ledger for small studios",
      },
      {
        artwork: (
          <picture>
            <source
              media="(max-width: 40rem)"
              srcSet={new URL("./artwork/art-pf-identity1.svg?no-inline", import.meta.url).href}
            />
            <img
              alt=""
              src={new URL("./artwork/art-pf-identity.svg?no-inline", import.meta.url).href}
            />
          </picture>
        ),
        detail: "Identity · 2024",
        id: "3",
        title: "Corner Press",
      },
    ],
    title: "Selected work",
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("heading", { name: "Wayfinder, a walking companion" }),
    ).toBeVisible();
  },
};
export const CaseIndex: Story = {
  args: {
    layout: "case-index",
    projects: [
      {
        artwork: (
          <picture>
            <source
              media="(max-width: 40rem)"
              srcSet={new URL("./artwork/art-pf-identity3.svg?no-inline", import.meta.url).href}
            />
            <img
              alt=""
              src={new URL("./artwork/art-pf-identity2.svg?no-inline", import.meta.url).href}
            />
          </picture>
        ),
        detail: "Identity, packaging · 2026",
        id: "0",
        title: "Harbor Coffee",
      },
      {
        artwork: (
          <picture>
            <source
              media="(max-width: 40rem)"
              srcSet={new URL("./artwork/art-mellow-signal1.svg?no-inline", import.meta.url).href}
            />
            <img
              alt=""
              src={new URL("./artwork/art-mellow-signal.svg?no-inline", import.meta.url).href}
            />
          </picture>
        ),
        detail: "Campaign system · 2025",
        id: "1",
        title: "Late Hour Radio",
      },
      {
        artwork: (
          <picture>
            <source
              media="(max-width: 40rem)"
              srcSet={new URL("./artwork/art-pf-dashboard3.svg?no-inline", import.meta.url).href}
            />
            <img
              alt=""
              src={new URL("./artwork/art-pf-dashboard2.svg?no-inline", import.meta.url).href}
            />
          </picture>
        ),
        detail: "Product design · 2025",
        id: "2",
        title: "Paper Kite",
      },
      {
        artwork: (
          <picture>
            <source
              media="(max-width: 40rem)"
              srcSet={new URL("./artwork/art-pf-posters3.svg?no-inline", import.meta.url).href}
            />
            <img
              alt=""
              src={new URL("./artwork/art-pf-posters2.svg?no-inline", import.meta.url).href}
            />
          </picture>
        ),
        detail: "Wayfinding, print · 2024",
        id: "3",
        title: "City Kitchen Week",
      },
    ],
    title: "Case index",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Harbor Coffee" })).toBeVisible();
  },
};
