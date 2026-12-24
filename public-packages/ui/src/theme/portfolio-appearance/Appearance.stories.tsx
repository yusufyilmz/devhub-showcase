import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { VariantGallery } from "../../__mocks__/VariantGallery";
import { AppearanceEditor } from "./AppearanceEditor";
import { HeroSettingsEditor } from "./HeroSettingsEditor";
import { ThemePreview } from "./ThemePreview";

const sample = {
  experienceLabel: "Experience",
  location: "Barcelona",
  name: "Alex Morgan",
  position: "Designer at Fieldwork Studio",
  summary: "I design software for libraries.",
  title: "Product designer",
};
const value = { accent: "cyan", defaultTheme: "light" } as const;

const meta = {
  component: ThemePreview,
  parameters: { layout: "padded" },
  title: "UI/Theme/Portfolio Appearance/Appearance",
} satisfies Meta<typeof ThemePreview>;

export default meta;

export const AllVariants: StoryObj = {
  render: () => (
    <VariantGallery
      variants={[
        ["Preview light", <ThemePreview appearance={value} key="l" mode="light" sample={sample} />],
        [
          "Preview dark",
          <ThemePreview
            appearance={{ ...value, accent: "violet", theme: "paper" }}
            key="d"
            mode="dark"
            sample={sample}
          />,
        ],
        ["Editor", <AppearanceEditor key="editor" onChange={fn()} sample={sample} value={value} />],
        [
          "Hero off",
          <HeroSettingsEditor key="off" onChange={fn()} onClear={fn()}>
            Preview content
          </HeroSettingsEditor>,
        ],
        [
          "Hero image",
          <HeroSettingsEditor
            hero={{ kind: "image", overlay: "soft", position: "center", url: "" }}
            key="on"
            onChange={fn()}
            onClear={fn()}
            upload={{ accept: "image/png", busy: false, onSelect: fn() }}
          >
            Preview content
          </HeroSettingsEditor>,
        ],
      ]}
      wide
    />
  ),
};
