// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1022-7490
// source=packages/ui/src/sections/media-and-editorial/posts-grid/PostsGridSection.tsx
// component=PostsGridSection

import figma from "figma";

const instance = figma.selectedInstance;
const layout = instance.getEnum("Layout", {
  "Featured article": "featured-article",
  "Filtered index": "filtered-index",
  "Issue index": "issue-index",
});
// Viewport is represented by the section's responsive layout.
const readText = (name: string) => {
  const layer = instance.findText(name);
  return layer.type === "TEXT" ? layer.textContent : name;
};
const headings = {
  "featured-article": {
    description: readText("A field guide to paying attention."),
    eyebrow: "Fieldnotes / Cover story",
    title: readText("Small things, big feelings."),
  },
  "filtered-index": {
    description: "Essays on places, objects and everyday life.",
    eyebrow: "Fieldnotes",
    title: "Browse the archive",
  },
  "issue-index": {
    description: readText("Three stories on place and how we live."),
    title: "Inside this issue",
  },
};
const heading =
  layout === "issue-index"
    ? instance.findInstance("Issue heading")
    : instance.findInstance("MyDevStudio / SectionHeading");
const fallback = headings[layout ?? "featured-article"];
const places = {
  body: readText("Notes from a quiet month."),
  id: "room-by-sea",
  imageUrl: "/examples/atlas-interface.svg",
  title: readText("A room by the sea."),
  url: "https://example.com/fieldnotes/a-room-by-the-sea",
  value: readText("Places"),
};
const living = {
  body: readText("Why we linger."),
  id: "long-table",
  imageUrl: "/examples/restaurant-dish.svg",
  title: readText("The long table."),
  url: "https://example.com/fieldnotes/the-long-table",
  value: readText("Living"),
};
const words = {
  body: readText("On noticing the ordinary."),
  id: "paying-attention",
  imageUrl: "/examples/form-study.svg",
  title: readText("Paying attention."),
  url: "https://example.com/fieldnotes/paying-attention",
  value: readText("Words"),
};
const cover = {
  body: readText(
    "A kettle on the stove, shifting window light, a table set for one. An essay on the details that make a room our own.",
  ),
  id: "cover-story",
  imageUrl: "/examples/blog-cover.svg",
  title: fallback.title,
  url: "https://example.com/fieldnotes/small-things-big-feelings",
};
const items = {
  "featured-article": [cover],
  "filtered-index": [words, places, living],
  "issue-index": [places, living, words],
};
const props = {
  archiveCategories:
    layout === "filtered-index" ? [places.value, words.value, living.value] : undefined,
  eyebrow:
    heading.type === "INSTANCE" && layout === "filtered-index"
      ? heading.getString("eyebrow")
      : fallback.eyebrow,
  layout,
  section: {
    id: `posts-grid-layouts-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
    items: items[layout ?? "featured-article"],
    options: {
      description:
        layout === "filtered-index" && heading.type === "INSTANCE"
          ? heading.getString("description")
          : fallback.description,
    },
    sectionType: "posts-grid",
    title: heading.type === "INSTANCE" ? heading.getString("title") : fallback.title,
    visible: true,
  },
};

export default {
  example: figma.code`<PostsGrid {...${JSON.stringify(props, null, 2)}} />`,
  id: "mydevstudio-posts-grid-layouts",
  imports: ['import { PostsGrid } from "@shared/ui/sections/media-and-editorial";'],
  metadata: { nestable: true },
};
