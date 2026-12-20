import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { FileText, Globe, Layers } from "@mydevstudio/ui/icons";

import { GuidePage, guideParameters, StoryLink } from "../guide/guide";
import { storyHref } from "../links";

const meta = {
  id: "pageforge-start-here",
  parameters: guideParameters,
  title: "PageForge/Start here",
} satisfies Meta;

export default meta;
const prefix = "apps-my-dev-studio-views-pageforge";
const builders = [
  {
    description: "Manage the pages in a site. Choose Home or Menu to open that page.",
    icon: Globe,
    location: "Studio → Sites → Olive Kitchen",
    name: "Site Builder",
    story: "pages",
  },
  {
    description: "Use a plus to add a section or drag a border to resize a row or column.",
    icon: FileText,
    location: "Olive Kitchen → Home",
    name: "Page Builder",
    story: "page-editor",
  },
  {
    description:
      "Click a service card to edit it. Drag the divider or try a theme option, then choose Done.",
    icon: Layers,
    location: "Home → Services",
    name: "Section Builder",
    story: "section-editor",
  },
];

export const StartHere: StoryObj<typeof meta> = {
  name: "Start here",
  play: async ({ canvas }) => {
    for (const { name, story } of builders) {
      await expect(canvas.getByRole("link", { name: new RegExp(name) })).toHaveAttribute(
        "href",
        storyHref(`${prefix}-site-builder--${story}`),
      );
    }
  },
  render: () => (
    <div className="px-lg">
      <GuidePage
        description="Follow one site through the three editors used in Studio. Try the sample pages here. Use Studio to save changes or publish."
        title="PageForge builders"
      >
        <nav aria-label="Live builders" className="grid gap-md md:grid-cols-3">
          {builders.map(({ icon: Icon, name, story, description, location }, i) => (
            <a
              className="flex flex-col gap-md rounded-xl border border-border bg-card p-lg text-card-foreground shadow-sm hover:border-primary focus-visible:ring-2"
              href={storyHref(`${prefix}-site-builder--${story}`)}
              key={story}
              target="_parent"
            >
              <div className="flex items-center justify-between text-primary">
                <Icon aria-hidden="true" />
                <span className="text-sm font-semibold">0{i + 1}</span>
              </div>
              <h2 className="text-xl font-semibold">{name}</h2>
              <p className="grow text-muted-foreground">{description}</p>
              <span className="border-t pt-md text-sm font-medium">{location}</span>
            </a>
          ))}
        </nav>
        <div className="grid gap-md sm:grid-cols-2">
          <section className="grid content-start gap-sm">
            <h2 className="text-lg font-semibold">Before editing</h2>
            <StoryLink id={`${prefix}-site-builder--create`}>Choose or create a site</StoryLink>
            <StoryLink id={`${prefix}-starter-gallery--browse`}>Browse templates</StoryLink>
            <StoryLink id={`${prefix}-create-page-form--existing-site`}>
              Add a page to a site
            </StoryLink>
          </section>
          <section className="grid content-start gap-sm">
            <h2 className="text-lg font-semibold">Other versions</h2>
            <p>
              The{" "}
              <StoryLink id={`${prefix}-page-builder--layout-and-sections`}>
                original editor
              </StoryLink>{" "}
              is still available for older drafts.
            </p>
            <p>
              <StoryLink id="pageforge--edit-section-from-page">Trials</StoryLink> contains earlier
              prototypes, including the floating tools and drag experiments.
            </p>
          </section>
        </div>
      </GuidePage>
    </div>
  ),
};
