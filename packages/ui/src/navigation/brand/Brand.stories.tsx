import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Brand } from "./Brand";
import { Wordmark } from "./Wordmark";

const brandStory = {
  args: { href: "#", label: "mydevstudio." },
} satisfies Meta<typeof Brand>;

const meta = {
  component: Brand,
  parameters: { layout: "centered" },
  subcomponents: { Wordmark },
  tags: ["autodocs"],
  title: "UI/Navigation/Brand",
} satisfies Meta<typeof Brand>;

export default meta;

type BrandStory = StoryObj<typeof brandStory & { component: typeof Brand }>;

export const Platform: BrandStory = {
  ...brandStory,
};

export const Portfolio: BrandStory = {
  ...brandStory,
  args: { ...brandStory.args, initials: "YY.", kind: "portfolio" },
};

export const Mark: BrandStory = {
  ...brandStory,
  args: { ...brandStory.args, kind: "mark", label: "mydevstudio home" },
};

export const AllVariants: BrandStory = {
  ...brandStory,
  parameters: { layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        ["Platform", <Brand key="platform" {...args} kind="platform" />],
        ["Portfolio", <Brand key="portfolio" {...args} initials="YY." kind="portfolio" />],
        ["Mark", <Brand key="mark" {...args} kind="mark" label="MyDevStudio home" />],
      ]}
    />
  ),
};

const wordmarkStory = {
  args: { initials: "ST" },
  render: (args) => <Wordmark {...args} />,
} satisfies Meta<typeof Wordmark>;

type WordmarkStory = StoryObj<typeof wordmarkStory & { component: typeof Wordmark }>;

export const WordmarkMedium: WordmarkStory = {
  ...wordmarkStory,
};

export const WordmarkLarge: WordmarkStory = {
  ...wordmarkStory,
  args: { ...wordmarkStory.args, size: "lg" },
};

export const WordmarkAllVariants: WordmarkStory = {
  ...wordmarkStory,
  parameters: { layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        ["Medium", <Wordmark key="medium" {...args} size="md" />],
        ["Large", <Wordmark key="large" {...args} size="lg" />],
      ]}
    />
  ),
};
