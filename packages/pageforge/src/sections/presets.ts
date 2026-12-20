import {
  type PageForgeGalleryImage,
  type PageForgeSectionDraft,
  type PageForgeSectionNode,
  pageForgeSectionDraftSchema,
} from "@internal/types/page";

export type SectionPreset =
  | { kind: "services" | "faq" }
  | { kind: "gallery" | "mixed"; images: readonly PageForgeGalleryImage[] };
type Document = PageForgeSectionDraft["document"];
type Recipe = Omit<Document, "kind" | "schemaVersion" | "preset">;
type Allocate = () => string;

function events(id: Allocate): Recipe {
  return {
    content: [
      {
        body: "From a small celebration to a table full of friends.",
        heading: "Make it an occasion",
        id: id(),
        kind: "text",
      },
      {
        alignment: "left",
        children: [
          {
            id: id(),
            item: {
              body: "Seasonal menus and thoughtful details for the people you bring together.",
              meta: "A room of your own.",
              title: "Private dining",
            },
            kind: "service",
          },
          {
            id: id(),
            item: {
              body: "Bring the kitchen to your celebration with a menu made for the occasion.",
              meta: "Good food, wherever you gather.",
              title: "Catering",
            },
            kind: "service",
          },
        ],
        gap: 24,
        id: id(),
        kind: "group",
        layout: "grid",
        smallScreens: "stack",
      },
    ],
    footer: {
      actions: [
        {
          destination: { anchor: "contact", type: "anchor" },
          id: id(),
          kind: "studio-button",
          label: "Plan your event",
          style: "primary",
        },
        {
          destination: { anchor: "menu", type: "anchor" },
          id: id(),
          kind: "studio-button",
          label: "See the menu",
          style: "text",
        },
      ],
      supportingText: "Tell us what you are planning.",
    },
    header: {
      description: "Private dining and catering, with the same seasonal care.",
      eyebrow: "Gather around",
      title: "Good food, shared together.",
    },
    name: "Event options",
  };
}

function recipe(input: SectionPreset, id: Allocate): Recipe {
  switch (input.kind) {
    case "services":
      return events(id);
    case "faq":
      return {
        content: [
          {
            id: id(),
            items: [
              {
                answer: "Yes, contact us with your date and party size.",
                id: id(),
                question: "Can we book a private room?",
              },
              {
                answer: "Yes, please mention dietary preferences when booking.",
                id: id(),
                question: "Are there vegetarian menus?",
              },
            ],
            kind: "faq",
            layout: "accordion",
          },
        ],
        header: { title: "Before your visit" },
        name: "FAQ",
      };
    case "gallery":
      return {
        content: [
          {
            id: id(),
            images: input.images.map((image) => ({ ...image, id: id() })),
            kind: "gallery",
            layout: "grid",
          },
        ],
        name: "Gallery",
      };
    case "mixed": {
      const [first] = input.images;
      if (!first) throw new RangeError("The mixed preset needs a foreground image");
      const content: PageForgeSectionNode[] = [
        {
          children: [
            { body: "A look inside our kitchen.", id: id(), kind: "text" },
            { id: id(), kind: "media", media: first },
          ],
          id: id(),
          kind: "group",
          layout: "split",
        },
        ...recipe({ images: input.images, kind: "gallery" }, id).content,
        {
          id: id(),
          items: [
            { destination: { anchor: "contact", type: "anchor" }, id: id(), label: "Enquire" },
          ],
          kind: "links",
        },
      ];
      return {
        content,
        footer: { supportingText: "Come and visit us." },
        header: { title: "In the kitchen" },
        name: "Our kitchen",
      };
    }
  }
}

/** Materialize an independent editable tree once, before proposing its insertion. */
export function createSectionPreset(
  input: SectionPreset,
  allocate: Allocate,
): PageForgeSectionDraft {
  const id = allocate();
  return pageForgeSectionDraftSchema.parse({
    document: {
      ...recipe(input, allocate),
      kind: "composition",
      preset: { key: input.kind, version: 1 },
      schemaVersion: 2,
    },
    id,
  });
}
