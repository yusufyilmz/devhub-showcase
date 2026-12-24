import type { Meta, StoryObj } from "@storybook/react-vite";

import { GroupedVariantGallery } from "../../__mocks__/VariantGallery";
import { SectionCatalog } from "./SectionCatalog";
import { SectionCatalogPreview, type SectionPreviewKind } from "./SectionCatalogPreview";
import { SectionPreviewSurface } from "./SectionPreviewSurface";

const kinds = [
  "accordion",
  "cards",
  "form",
  "gallery",
  "hero",
  "links",
  "map",
  "people",
  "pricing",
  "quote",
  "skills",
  "stats",
  "steps",
  "tabs",
  "text",
  "timeline",
  "video",
] as const satisfies readonly SectionPreviewKind[];
const sections = [
  { category: "Story", description: "Introduce yourself.", id: "hero", name: "Hero" },
  { category: "Work", description: "Show recent work.", id: "cards", name: "Cards" },
  { category: "Media", description: "Share images.", id: "gallery", name: "Gallery" },
] as const;

const meta = {
  component: SectionCatalogPreview,
  parameters: { layout: "padded" },
  title: "UI/Editors/Catalog/Section Catalog",
} satisfies Meta<typeof SectionCatalogPreview>;

export default meta;

export const AllVariants: StoryObj = {
  render: () => (
    <GroupedVariantGallery
      groups={[
        [
          "Thumbnails",
          kinds.map((kind) => [kind, <SectionCatalogPreview key={kind} kind={kind} />]),
        ],
        [
          "Surfaces",
          [
            [
              "Framed",
              <SectionPreviewSurface key="framed" label="Example section">
                <p>Section content</p>
              </SectionPreviewSurface>,
            ],
            [
              "Embedded",
              <SectionPreviewSurface embedded key="embedded" label="Embedded section">
                <p>Section content</p>
              </SectionPreviewSurface>,
            ],
          ],
        ],
        [
          "Catalog",
          [
            [
              "Browse",
              <SectionCatalog
                key="catalog"
                renderPreview={(id) => <p>{id} preview</p>}
                renderThumbnail={(id) => <SectionCatalogPreview kind={id} />}
                sections={sections}
              />,
            ],
          ],
        ],
      ]}
    />
  ),
};
