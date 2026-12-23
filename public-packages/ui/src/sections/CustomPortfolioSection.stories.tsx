import type { Meta, StoryObj } from "@storybook/react-vite";

import { GroupedVariantGallery } from "../story-helpers/VariantGallery";
import { CustomPortfolioSection } from "./CustomPortfolioSection";
import { RenderSection } from "./RenderSection";
import type { SectionProps } from "./types";

const section = {
  id: "research",
  items: [
    { body: "We spoke to twelve local readers.", id: "calls", title: "Interviews", url: "" },
    { body: "Readers tried two versions.", id: "tests", title: "Prototypes", url: "" },
  ],
  renderer: "cards",
  title: "Library research",
  visible: true,
} satisfies SectionProps["section"];

const meta = {
  args: { section },
  component: CustomPortfolioSection,
  title: "UI/Sections/Custom Portfolio Section",
} satisfies Meta<typeof CustomPortfolioSection>;

export default meta;

const views = ["cards", "text", "steps", "accordion", "tabs", "list"] as const;

export const AllVariants: StoryObj<typeof meta> = {
  render: () => (
    <GroupedVariantGallery
      groups={[
        [
          "Free-form views",
          views.map((renderer) => [
            renderer,
            <CustomPortfolioSection
              key={renderer}
              section={{ ...section, id: `custom-${renderer}`, renderer, title: renderer }}
            />,
          ]),
        ],
        [
          "Registered type",
          [
            [
              "faq",
              <RenderSection
                key="faq"
                section={{ ...section, id: "custom-faq", sectionType: "faq" }}
              />,
            ],
          ],
        ],
      ]}
      wide
    />
  ),
};
