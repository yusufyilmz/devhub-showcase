// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2293-846
// source=packages/ui/src/sections/media-and-editorial/blog-post/BlogPost.tsx
// component=BlogPost

import figma from "figma";

const instance = figma.selectedInstance;
// The two Figma viewport variants use the same content and respond to their container in React.
const readText = (name: string) => {
  const layer = instance.findText(name);
  return layer.type === "TEXT" ? layer.textContent : name;
};
const author = {
  bio: readText("Writes about ordinary mornings."),
  byline: readText("By Mira Okafor · 6 minutes"),
  name: readText("Mira Okafor"),
};
const blocks = [
  {
    id: "kettle",
    kind: "paragraph",
    text: readText(
      "The kettle takes four minutes. For most of last year I spent them reading something I would not remember, which is a strange way to spend the only quiet part of a day.",
    ),
  },
  {
    id: "light",
    kind: "paragraph",
    text: readText(
      "This winter I tried standing still instead. The window does more than I had given it credit for: the light arrives on the far wall first, then the table, then the cup.",
    ),
  },
  {
    id: "attention",
    kind: "pull-quote",
    text: readText("Attention is not a mood you wait for. It is a chair you sit in."),
  },
  { id: "garden", kind: "heading", text: readText("What the garden keeps") },
  {
    id: "morning",
    kind: "paragraph",
    text: readText(
      "Outside, nothing has hurried for anyone. A neighbour once told me she learned more from one fig tree watched for a year than from a shelf of books about patience.",
    ),
  },
];

const coverType = instance.getEnum("Cover", {
  Carousel: "carousel",
  Image: "image",
  Video: "video",
});
const coverImage = {
  alt: "An illustrated view through a window over a field",
  src: "/examples/blog-cover.svg",
};
const covers = {
  carousel: {
    images: [
      { ...coverImage, id: "window" },
      { alt: "Second article illustration", id: "second", src: "/examples/atlas-interface.svg" },
      { alt: "Third article illustration", id: "third", src: "/examples/form-study.svg" },
    ],
    kind: "carousel",
  },
  image: { kind: "image", ...coverImage },
  video: {
    kind: "video",
    poster: coverImage,
    src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
};
const props = {
  author,
  blocks,
  cover: coverType ? covers[coverType] : undefined,
  item: {
    body: "",
    id: "attention",
    title: instance.getString("Title"),
    url: "",
    value: "Words · Issue 07",
  },
  showCover: instance.getBoolean("Show cover"),
  summary: instance.getString("Summary"),
};

export default {
  example: figma.code`<BlogPost {...${JSON.stringify(props, null, 2)}} />`,
  id: "mydevstudio-section-blog-post",
  imports: ['import { BlogPost } from "@shared/ui/sections/media-and-editorial";'],
  metadata: { nestable: true },
};
