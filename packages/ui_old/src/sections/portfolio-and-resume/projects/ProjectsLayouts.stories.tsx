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
            <source media="(max-width: 40rem)" srcSet="/artwork/projects/art-pf-app1.svg" />
            <img alt="" src="/artwork/projects/art-pf-app.svg" />
          </picture>
        ),
        detail: "App · 2026",
        id: "0",
        title: "Wayfinder, a walking companion",
      },
      {
        artwork: (
          <picture>
            <source media="(max-width: 40rem)" srcSet="/artwork/projects/art-pf-posters1.svg" />
            <img alt="" src="/artwork/projects/art-pf-posters.svg" />
          </picture>
        ),
        detail: "Print · 2025",
        id: "1",
        title: "Night Programme",
      },
      {
        artwork: (
          <picture>
            <source media="(max-width: 40rem)" srcSet="/artwork/projects/art-pf-dashboard1.svg" />
            <img alt="" src="/artwork/projects/art-pf-dashboard.svg" />
          </picture>
        ),
        detail: "Web · 2025",
        id: "2",
        title: "Ledger for small studios",
      },
      {
        artwork: (
          <picture>
            <source media="(max-width: 40rem)" srcSet="/artwork/projects/art-pf-identity1.svg" />
            <img alt="" src="/artwork/projects/art-pf-identity.svg" />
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
            <source media="(max-width: 40rem)" srcSet="/artwork/projects/art-pf-identity3.svg" />
            <img alt="" src="/artwork/projects/art-pf-identity2.svg" />
          </picture>
        ),
        detail: "Identity, packaging · 2026",
        id: "0",
        title: "Harbor Coffee",
      },
      {
        artwork: (
          <picture>
            <source media="(max-width: 40rem)" srcSet="/artwork/projects/art-mellow-signal1.svg" />
            <img alt="" src="/artwork/projects/art-mellow-signal.svg" />
          </picture>
        ),
        detail: "Campaign system · 2025",
        id: "1",
        title: "Late Hour Radio",
      },
      {
        artwork: (
          <picture>
            <source media="(max-width: 40rem)" srcSet="/artwork/projects/art-pf-dashboard3.svg" />
            <img alt="" src="/artwork/projects/art-pf-dashboard2.svg" />
          </picture>
        ),
        detail: "Product design · 2025",
        id: "2",
        title: "Paper Kite",
      },
      {
        artwork: (
          <picture>
            <source media="(max-width: 40rem)" srcSet="/artwork/projects/art-pf-posters3.svg" />
            <img alt="" src="/artwork/projects/art-pf-posters2.svg" />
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
