import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import {
  createPageForgeServicesComposition,
  type PageForgeListSection,
  type PageForgeSectionComposition,
  pageForgeSectionCompositionSchema,
} from "@shared/types/page";
import { Button } from "@shared/ui-v2/button";
import { CollectionGrid } from "@shared/ui-v2/collection-grid";
import { ContentGroup } from "@shared/ui-v2/content-group";
import { MediaFigure } from "@shared/ui-v2/media-figure";
import { Section } from "@shared/ui-v2/section";
import { SectionBackground } from "@shared/ui-v2/section-background";
import { SectionCard } from "@shared/ui-v2/section-card";
import { SectionContent } from "@shared/ui-v2/section-content";
import { SectionHeader } from "@shared/ui-v2/section-header";
import { ThemeScope } from "@shared/ui-v2/theme-scope";
import { WorkMedia } from "@shared/ui-v2/work-media";

const legacyServices = {
  body: "A focused set of services for teams building useful digital products.",
  heading: "Thoughtful design, from idea to launch.",
  items: [
    {
      body: "Interviews, synthesis and usability tests that turn assumptions into a clear direction.",
      meta: "Understand your audience.",
      title: "Design research",
    },
    {
      body: "Clear flows, thoughtful interfaces and accessible experiences, ready for your team to build.",
      meta: "Make complex things feel simple.",
      title: "Product design",
    },
    {
      body: "Reusable components and practical guidance that help your product grow with confidence.",
      meta: "Create consistency that lasts.",
      title: "Design systems",
    },
  ],
  kind: "list",
  schemaVersion: 1,
} satisfies PageForgeListSection;

const services = createPageForgeServicesComposition({
  groupId: "10000000-0000-4000-8000-000000000002",
  itemIds: [
    "10000000-0000-4000-8000-000000000003",
    "10000000-0000-4000-8000-000000000004",
    "10000000-0000-4000-8000-000000000005",
  ],
  section: { document: legacyServices, id: "10000000-0000-4000-8000-000000000001" },
});
const cover = {
  alt: "Field notes artwork",
  assetId: "10000000-0000-4000-8000-000000000006",
  caption: "Field notes from a design research project",
  enabled: true,
};
const fixtureAssets: Readonly<Record<string, string>> = {
  [cover.assetId]: "/masonry/field-notes.svg",
};

type ContentNode = PageForgeSectionComposition["document"]["content"][number];

function ServiceContent({ node }: { node: ContentNode }) {
  if (node.kind === "service") {
    return (
      <SectionCard
        data-service-id={node.id}
        description={node.item.meta}
        interaction="static"
        title={node.item.title}
      >
        {node.item.body && <p className="m-0 text-sm">{node.item.body}</p>}
      </SectionCard>
    );
  }

  const children = node.children.map((child) => <ServiceContent key={child.id} node={child} />);
  if (node.layout === "grid") return <CollectionGrid>{children}</CollectionGrid>;

  return <ContentGroup layout={node.layout}>{children}</ContentGroup>;
}

function ServicesPreview({ composition }: { composition: PageForgeSectionComposition }) {
  const { content, cover, header } = composition.document;
  const headingId = `services-${composition.id}`;
  const image = cover?.enabled ? fixtureAssets[cover.assetId] : undefined;
  return (
    <Section
      aria-labelledby={header?.title ? headingId : undefined}
      background={<SectionBackground className="h-full" surface="muted" />}
      cover={
        image && cover ? (
          <MediaFigure caption={cover.caption}>
            <WorkMedia imageUrl={image} title={cover.alt} />
          </MediaFigure>
        ) : undefined
      }
      header={
        header?.title ? (
          <SectionHeader
            description={header.description}
            eyebrow="What I do"
            id={headingId}
            level={2}
            title={header.title}
          />
        ) : (
          header?.description && <p className="m-0 text-muted-foreground">{header.description}</p>
        )
      }
    >
      <SectionContent>
        {content.map((node) => (
          <ServiceContent key={node.id} node={node} />
        ))}
      </SectionContent>
    </Section>
  );
}

function ServicesFixture() {
  const [composition, setComposition] = useState(services);
  const [saved, setSaved] = useState<string>();
  const hasCover = composition.document.cover?.enabled ?? false;
  const isMasonry = composition.document.content.some(
    (node) => node.kind === "group" && node.layout === "masonry",
  );

  return (
    <main>
      <div className="mx-auto flex max-w-[75rem] flex-wrap gap-sm p-lg">
        <Button
          aria-pressed={isMasonry}
          onClick={() =>
            setComposition(({ document, id }) => ({
              document: {
                ...document,
                content: document.content.map((node) =>
                  node.kind === "group"
                    ? { ...node, layout: isMasonry ? "grid" : "masonry" }
                    : node,
                ),
              },
              id,
            }))
          }
          variant="outline"
        >
          Masonry
        </Button>
        <Button
          aria-pressed={hasCover}
          onClick={() =>
            setComposition(({ document, id }) => ({
              document: {
                ...document,
                cover: { ...(document.cover ?? cover), enabled: !hasCover },
              },
              id,
            }))
          }
          variant="outline"
        >
          Cover
        </Button>
        <Button
          onClick={() =>
            setSaved(JSON.stringify(pageForgeSectionCompositionSchema.parse(composition)))
          }
        >
          Save fixture
        </Button>
        <Button
          disabled={!saved}
          onClick={() => {
            if (saved) setComposition(pageForgeSectionCompositionSchema.parse(JSON.parse(saved)));
          }}
          variant="outline"
        >
          Reload saved fixture
        </Button>
      </div>
      <ServicesPreview composition={composition} />
    </main>
  );
}

const meta = {
  parameters: { chromatic: { viewports: [390, 1440] }, layout: "fullscreen" },
  title: "Storybook/Guide/Services Composition",
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const InheritedTheme: Story = {
  render: () => <ServicesPreview composition={services} />,
};

export const IndependentDarkPreview: Story = {
  render: () => (
    <ThemeScope brand="sand" mode="dark">
      <ServicesPreview composition={services} />
    </ThemeScope>
  ),
};

export const SaveAndReload: Story = {
  play: async ({ canvas, userEvent }) => {
    const section = canvas.getByRole("region", { name: legacyServices.heading });
    const itemIds = () =>
      Array.from(section.querySelectorAll("[data-service-id]"), (item) =>
        item.getAttribute("data-service-id"),
      );
    const initialIds = itemIds();
    const masonry = canvas.getByRole("button", { name: "Masonry" });
    const coverToggle = canvas.getByRole("button", { name: "Cover" });

    await expect(initialIds).toHaveLength(3);
    await userEvent.click(masonry);
    await userEvent.click(coverToggle);
    await userEvent.click(canvas.getByRole("button", { name: "Save fixture" }));
    await userEvent.click(masonry);
    await userEvent.click(coverToggle);
    await expect(within(section).queryByRole("img", { name: cover.alt })).not.toBeInTheDocument();

    await userEvent.click(canvas.getByRole("button", { name: "Reload saved fixture" }));
    await expect(masonry).toHaveAttribute("aria-pressed", "true");
    await expect(within(section).getByRole("img", { name: cover.alt })).toBeVisible();
    await expect(itemIds()).toEqual(initialIds);
  },
  render: () => <ServicesFixture />,
};
