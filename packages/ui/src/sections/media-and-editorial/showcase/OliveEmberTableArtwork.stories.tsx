import type { Meta, StoryObj } from "@storybook/react-vite";

import { OliveEmberTableArtwork } from "./OliveEmberTableArtwork";

const meta = {
  component: OliveEmberTableArtwork,
  id: "ui-sections-showcase-section-olive-ember-table-artwork",
  parameters: { layout: "centered" },
  title: "UI/Sections/Media And Editorial/Showcase/Olive Ember Table Artwork",
} satisfies Meta<typeof OliveEmberTableArtwork>;

export default meta;
export const Table: StoryObj<typeof meta> = {};
