import type { SectionCollectionOptions } from "./types";

export const research = {
  items: [
    { content: "We spoke to twelve local readers.", id: "interviews", title: "Interviews" },
    {
      content: "Readers tried two versions of the catalogue.",
      id: "prototypes",
      title: "Prototypes",
    },
    { content: "Every reader could reserve a book unaided.", id: "results", title: "Results" },
  ],
  label: "Library research",
} satisfies SectionCollectionOptions;
