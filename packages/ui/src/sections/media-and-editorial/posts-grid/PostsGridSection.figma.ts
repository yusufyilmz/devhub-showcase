// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-7003
// source=packages/ui/src/sections/media-and-editorial/posts-grid/PostsGridSection.tsx
// component=PostsGridSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "A dashboard that makes research easier to navigate.",
      id: "posts-grid-1",
      imageUrl: "/examples/atlas-interface.svg",
      period: "June 2026",
      title: "Making an archive searchable",
      url: "",
    },
    {
      body: "A visual identity for a neighborhood arts festival.",
      id: "posts-grid-2",
      imageUrl: "/examples/orbit-brand.svg",
      period: "April 2026",
      title: "Designing a festival identity",
      url: "",
    },
  ],
  options: {
    columns: 3,
    description: "Short reads from the studio journal.",
  },
  renderer: "cards",
  sectionType: "posts-grid",
  title: "Recent articles",
  visible: true,
};

const items = [
  {
    ...fixture.items[0],
    period: instance.getString("Item 1 period"),
    title: instance.getString("Item 1 title"),
  },
  {
    ...fixture.items[1],
    period: instance.getString("Item 2 period"),
    title: instance.getString("Item 2 title"),
  },
];

const section = {
  ...fixture,
  id: `custom-posts-grid-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<PostsGrid section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-posts-grid-section",
  imports: ['import { PostsGrid } from "@shared/ui/sections/media-and-editorial";'],
  metadata: { nestable: true },
};
