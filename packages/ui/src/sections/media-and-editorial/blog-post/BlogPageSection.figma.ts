// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-6933
// source=packages/ui/src/sections/media-and-editorial/blog-post/BlogPageSection.tsx
// component=BlogPageSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "What changed when I treated performance as a design constraint.",
      id: "blog-page-1",
      imageUrl: "/examples/form-study.svg",
      period: "May 2026",
      title: "Designing for a slower web",
      url: "",
      value: "Design practice",
    },
    {
      body: "A dashboard that makes research easier to navigate.",
      id: "blog-page-2",
      imageUrl: "/examples/atlas-interface.svg",
      period: "April 2026",
      title: "Making an archive searchable",
      url: "",
    },
    {
      body: "A visual identity for a neighborhood arts festival.",
      id: "blog-page-3",
      imageUrl: "/examples/orbit-brand.svg",
      period: "March 2026",
      title: "Designing a festival identity",
      url: "",
    },
  ],
  options: {
    columns: 3,
    description: "Longer notes on the work behind the scenes.",
    layout: "blog-featured",
  },
  renderer: "cards",
  sectionType: "blog-page",
  title: "Studio journal",
  visible: true,
};

const items = [
  {
    ...fixture.items[0],
    body: instance.getString("Item 1 body"),
    title: instance.getString("Item 1 title"),
  },
  {
    ...fixture.items[1],
    period: instance.getString("Item 2 period"),
    title: instance.getString("Item 2 title"),
  },
  {
    ...fixture.items[2],
    period: instance.getString("Item 3 period"),
    title: instance.getString("Item 3 title"),
  },
];

const section = {
  ...fixture,
  id: `custom-blog-page-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<BlogPageSection section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-blog-page-section",
  imports: ['import { BlogPageSection } from "@shared/ui/sections";'],
  metadata: { nestable: true },
};
