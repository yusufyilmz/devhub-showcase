import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../../__mocks__/VariantGallery";
import { SectionCard } from "./SectionCard";

const meta = {
  component: SectionCard,
  title: "UI/Sections/Core/Section Card",
} satisfies Meta<typeof SectionCard>;

export default meta;

export const AllVariants: StoryObj<typeof meta> = {
  render: () => (
    <VariantGallery
      variants={[
        [
          "Title and description",
          <SectionCard description="Twelve readers" key="full" title="Interviews">
            We spoke to local readers.
          </SectionCard>,
        ],
        [
          "Title only",
          <SectionCard key="title" title="Prototypes">
            Readers tried two versions.
          </SectionCard>,
        ],
        ["Body only", <SectionCard key="body">Every reader reserved a book.</SectionCard>],
        [
          "Outline",
          <SectionCard key="outline" title="Results" type="outline">
            No help was needed.
          </SectionCard>,
        ],
      ]}
    />
  ),
};
