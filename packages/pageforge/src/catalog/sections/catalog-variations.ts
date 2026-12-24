import {
  type PageForgeSectionNode as Node,
  type PageForgeAsset,
  type PageForgeSectionDraft,
  pageForgeGalleryLimits,
  pageForgeSectionDraftSchema,
} from "@internal/types/page";

import { publicEditorialExamples as editorial } from "./public-examples";
import { sampleExamples as samples } from "./sample-content";
import { sectionContent } from "./section-content";

type Group = Extract<Node, { kind: "group" }>;
type Entry = { title: string; body: string; value?: string; period?: string };
type Gallery = Extract<Node, { kind: "gallery" }>;
const id = () => crypto.randomUUID();

function text(body: string, heading?: string): Extract<Node, { kind: "text" }> {
  return { body, heading, id: id(), kind: "text" };
}
function group<T extends Group["children"][number]>(
  layout: Group["layout"],
  children: T[],
  collection?: Group["collection"],
) {
  return {
    children,
    collection,
    id: id(),
    kind: "group",
    layout,
    smallScreens: "stack",
  } satisfies Group;
}
function cards(items: Entry[], layout: Group["layout"], collection?: Group["collection"]) {
  return group(
    layout,
    items.map(
      ({ title, body, value, period }): Extract<Node, { kind: "card" }> => ({
        body,
        card: { type: layout === "stack" ? "ghost" : "outline" },
        description: value ?? period,
        id: id(),
        kind: "card",
        title,
      }),
    ),
    collection,
  );
}
function questions(items: Entry[], layout: "accordion" | "tabs"): Extract<Node, { kind: "faq" }> {
  return {
    id: id(),
    items: items.map((item) => ({ answer: item.body, id: id(), question: item.title })),
    kind: "faq",
    layout,
  };
}
function inquiry(): Extract<Node, { kind: "text" }> {
  return { body: "", id: id(), inquiry: {}, kind: "text" };
}
function preset(kind: string, title: string, description: string, content: Node[]) {
  // All variants use the ordinary editable document. Nothing dispatches on the preset key.
  const key = kind.toLowerCase().replaceAll(" ", "-");
  const draft: PageForgeSectionDraft = pageForgeSectionDraftSchema.parse({
    document: {
      content,
      header: { description, title },
      kind: "composition",
      name: kind,
      preset: { key, version: 1 },
      schemaVersion: 2,
    },
    id: id(),
  });
  const subtitle = /^(Sample|Example)\b/.test(description) ? `Sample · ${title}` : title;
  const needsImages =
    content.length === 1 && content[0]?.kind === "gallery" && !content[0].images.length;
  return { draft: needsImages ? undefined : draft, kind, subtitle };
}

function artwork(assets: PageForgeAsset[], layout: Gallery["layout"]): Gallery {
  return {
    id: id(),
    images: assets.slice(0, pageForgeGalleryLimits.images).map((asset) => ({
      alt: asset.label.slice(0, pageForgeGalleryLimits.alt),
      assetId: asset.id,
      caption: asset.label.slice(0, pageForgeGalleryLimits.caption),
      crop: "fit",
      id: id(),
    })),
    kind: "gallery",
    layout,
  };
}

function editorialLayouts(assets: PageForgeAsset[]) {
  const { faq, custom, menu, stats, careers } = sectionContent((name) => name);
  const article = editorial["article-content"];
  const paragraphs = () => article.items?.map((item) => text(item.body, item.title)) ?? [];
  const hours = [
    { body: "10:00–18:00", title: "Tuesday to Friday" },
    { body: "10:00–14:00", title: "Saturday" },
    { body: "Closed", title: "Sunday and Monday" },
  ];
  const intro = () => text("Answers about timelines, scope and delivery.", "Planning your project");
  const disclosure = () => questions(faq.items, "accordion");
  return [
    preset(
      "Course curriculum",
      "Printmaking workshop",
      "Three sessions, from a sketch to a small edition.",
      [
        questions(
          [
            {
              body: "Make a two-tone sketch and transfer it to your block.",
              title: "01 · Plan the image",
            },
            {
              body: "Cut the light areas and pull a proof to check the shapes.",
              title: "02 · Carve and proof",
            },
            {
              body: "Register, number and sign your final prints.",
              title: "03 · Print the edition",
            },
          ],
          "accordion",
        ),
      ],
    ),
    preset(
      "Studio notebook",
      custom.title,
      custom.description,
      custom.items.map((item) => text(item.body, item.title)),
    ),
    preset("Artwork mosaic", "Selected artwork", "A lead image with supporting studies.", [
      artwork(assets, "featured"),
    ]),
    preset("Artwork masonry", "Selected artwork", "Studies in their original proportions.", [
      artwork(assets, "masonry"),
    ]),
    preset("Artwork cards", "Selected artwork", "Illustrations and identity studies.", [
      artwork(assets, "cards"),
    ]),
    preset("Artwork carousel", "Selected artwork", "Browse one piece at a time.", [
      artwork(assets, "carousel"),
    ]),
    preset("Reading layout", article.title, article.description, paragraphs()),
    preset("Photo essay", article.title, article.description, [
      artwork(assets, "carousel"),
      ...paragraphs(),
    ]),
    preset(
      "Project inquiry",
      "Tell me about your project",
      "Share your timeline and what you need.",
      [
        group("split", [
          text(
            "Include your preferred dates and the type of work you have in mind.",
            "Project brief",
          ),
          inquiry(),
        ]),
      ],
    ),
    preset(
      "Inline inquiry",
      "Contact the studio",
      "Write a message and review it in your email app.",
      [inquiry()],
    ),
    preset("Opening hours", "Visit the studio", "Example hours · Madrid local time", [
      cards(hours, "stack", "facts"),
    ]),
    preset("Visit details", "Find the studio", "Example visit information", [
      group("split", [
        text("Take the courtyard entrance. The workshop is on the ground floor.", "Getting here"),
        cards(hours, "stack", "facts"),
      ]),
    ]),
    preset("FAQ with introduction", faq.title, faq.description, [
      group("split", [intro(), disclosure()]),
    ]),
    preset("Reversed FAQ", faq.title, faq.description, [group("split", [disclosure(), intro()])]),
    preset("Featured menu", menu.title, menu.description, [cards(menu.items, "split")]),
    preset("Menu by course", menu.title, menu.description, [cards(menu.items, "stack", "facts")]),
    preset("Metric index", stats.title, stats.description, [cards(stats.items, "stack", "facts")]),
    preset(
      "Compact job index",
      careers.title,
      "Example openings · Public role descriptions only.",
      [cards(careers.items, "stack", "facts")],
    ),
  ];
}

// These are author-owned public examples. Never read a signed-in workspace to populate them.
function publicLayouts() {
  const tasks = samples["task-planner"];
  const week = samples["weekly-planner"];
  const workout = samples.workout;
  const chat = samples["assistant-conversation"];
  const welcome = samples["chat-welcome"];
  return [
    preset("Task grid", tasks.title, tasks.description, [cards(tasks.items, "grid")]),
    preset("Focus session", "Today's focus", tasks.description, [
      group("split", [
        text("Prepare ingredients for the lunch service.", "09:00 · Kitchen"),
        cards(tasks.items.slice(1, 3), "stack", "steps"),
      ]),
    ]),
    preset("Compact agenda", week.title, week.description, [
      cards(week.items, "stack", "timeline"),
    ]),
    preset("Basket and payment", "Check your order", "Sample basket · No payment is taken.", [
      cards(
        [
          { body: "Tomato glaze · One cup", title: "Wobble cup", value: "€18" },
          { body: "Studio pickup", title: "Delivery", value: "Free" },
          { body: "Includes tax", title: "Total", value: "€18" },
        ],
        "stack",
        "basket",
      ),
    ]),
    preset("Inline basket", "Shopping bag", "Sample basket · No payment is taken.", [
      cards(
        [
          { body: "1 × €18", title: "Wobble cup", value: "€18" },
          { body: "Studio pickup", title: "Total", value: "€18" },
        ],
        "row",
        "facts",
      ),
    ]),
    preset("Editorial collections", "Objects for the home", "Sample showroom collections.", [
      cards(
        [
          { body: "Stoneware and glass for everyday use.", title: "At the table" },
          { body: "Lighting and storage for a workspace.", title: "At the desk" },
        ],
        "split",
      ),
    ]),
    preset("Two-day schedule", "Agenda", "Example programme · Europe/Madrid", [
      questions(
        [
          {
            body: "09:30  Doors and coffee\n10:00  Streets as shared rooms\n11:15  Repairable by design\n13:30  Mapping a public space",
            title: "Day 1",
          },
          {
            body: "10:00  Neighbourhood walk\n12:00  Group critique\n15:00  Open studio",
            title: "Day 2",
          },
        ],
        "tabs",
      ),
    ]),
    preset(
      "Availability and booking",
      "Visit the workshop",
      "Example availability · Europe/Madrid. Registration is closed.",
      [
        cards(
          [
            { body: "No places available", title: "Studio visit", value: "45 minutes" },
            { body: "Next dates to be announced", title: "Group workshop", value: "2 hours" },
          ],
          "grid",
        ),
      ],
    ),
    preset("Credentials", "Selected credentials", "Sample professional qualifications.", [
      cards(
        [
          { body: "Studio learning programme", period: "2025", title: "Accessible design" },
          { body: "City design school", period: "2024", title: "Service design" },
        ],
        "stack",
        "timeline",
      ),
    ]),
    preset("Training and meals", "A training week", "Sample week for a fictional class.", [
      group("grid", [
        cards(samples["fitness-week"].items, "stack", "timeline"),
        cards(samples.meal.items, "stack", "facts"),
      ]),
    ]),
    preset("Workout focus", workout.title, workout.description, [
      cards(workout.items, "stack", "steps"),
    ]),
    preset("Working set", "Training session", "Sample set log with fictional values.", [
      group("split", [
        text("8 reps · 2 minutes rest", "Set 2 of 3"),
        cards(workout.items, "stack", "facts"),
      ]),
    ]),
    preset("Fitness dashboard", "Training summary", "Sample coaching programme.", [
      cards(samples["fitness-metrics"].items, "row", "metrics"),
      cards(samples["fitness-agenda"].items, "stack", "timeline"),
    ]),
    preset("Visitor conversation", chat.title, chat.description, [
      group(
        "stack",
        chat.items.map((item, i) => ({
          body: item.body,
          card: { type: i % 2 ? "subtle" : "outline" },
          id: id(),
          kind: "card",
          title: item.title,
        })),
      ),
    ]),
    preset("Visitor welcome", "How can I help?", welcome.description, [
      questions(
        [
          {
            body: "We design books, identities and digital collections.",
            title: "What does the studio do?",
          },
          {
            body: "The project archive includes selected commissions.",
            title: "Where can I see the work?",
          },
        ],
        "accordion",
      ),
    ]),
  ];
}

export function catalogVariations(assets: PageForgeAsset[]) {
  return [...editorialLayouts(assets), ...publicLayouts()];
}
