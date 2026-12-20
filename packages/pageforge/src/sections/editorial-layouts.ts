import {
  type PageForgeSectionNode as Node,
  type PageForgeAsset,
  type PageForgeSectionDraft,
  pageForgeGalleryLimits,
  pageForgeSectionDraftSchema,
} from "@internal/types/page";

import { publicEditorialExamples } from "./public-examples";
import { sectionContent } from "./section-content";

type Group = Extract<Node, { kind: "group" }>;
type Card = Extract<Node, { kind: "card" }>;
type Header = NonNullable<PageForgeSectionDraft["document"]["header"]>;
const id = () => crypto.randomUUID();

function preset(kind: string, header: Header, content: Node[]) {
  const draft = pageForgeSectionDraftSchema.parse({
    document: {
      content,
      header,
      kind: "composition",
      name: kind,
      preset: { key: kind.toLowerCase().replaceAll(" ", "-"), version: 1 },
      schemaVersion: 2,
    },
    id: id(),
  });
  return { draft, kind, subtitle: `Sample · ${header.title}` };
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

function card(title: string, fields: Omit<Card, "id" | "kind" | "title">): Card {
  return { ...fields, id: id(), kind: "card", title };
}

// The historical stories at 6131d196 use example.com links. Keep them editable
// and independent of the current visitor, the site address and profile details.
function action(label: string, path: string, primary = false) {
  return {
    destination: { type: "external", url: `https://example.com/${path}` },
    id: id(),
    kind: "studio-button",
    label,
    style: primary ? "primary" : "outline",
  } as const;
}

const collection = [
  ["Ember chair", "Wool, steel"],
  ["Dome lamp", "Enamel"],
  ["Moon study", "Brass, glass"],
  ["Wave vessel", "Glazed clay"],
  ["Orbit tray", "Lacquer"],
  ["Studio cup", "Stoneware"],
] as const;
const issue = [
  ["A room by the sea.", "Places", "Notes from a quiet month.", "a-room-by-the-sea"],
  ["The long table.", "Living", "Why we linger.", "the-long-table"],
  ["Paying attention.", "Words", "On noticing the ordinary.", "paying-attention"],
] as const;

export function editorialLayouts(assets: PageForgeAsset[]) {
  const approved = assets.filter((asset) => asset.status === "approved");
  function media(index: number, aspect: "1:1" | "3:2" = "3:2"): Card["media"] {
    const asset = approved[index];
    if (!asset) return;
    return {
      alt: asset.label.slice(0, pageForgeGalleryLimits.alt),
      aspect,
      assetId: asset.id,
      crop: "fit",
    };
  }

  const { custom, text } = sectionContent((name) => name);
  const [opening, quote] = text.items[0]?.body.split("\n\n") ?? [];
  const facts = publicEditorialExamples["project-facts-case-study"];
  const factsHeading = { description: facts.description, title: facts.title };
  // A multi-item facts collection has its own grid. Keep each label/value
  // semantic while letting the containing group choose a row or a stack.
  function projectFacts(layout: "row" | "stack") {
    return group(
      layout,
      (facts.items ?? []).map(({ title, body }) =>
        group(
          "stack",
          [
            card(title, {
              card: { interaction: "static", type: layout === "stack" ? "ghost" : "outline" },
              description: body,
            }),
          ],
          "facts",
        ),
      ),
    );
  }

  function social(
    layout: "business" | "creator" | "musician",
    title: string,
    caption: string,
    labels: string[],
  ): Node[] {
    const feature = card(title, {
      actions: [action(caption, "feature")],
      card: {
        presentation:
          layout === "musician"
            ? { kind: "project" }
            : {
                kind: "content",
                layout: layout === "business" && approved.length ? "split" : "stacked",
                treatment: "minimal",
              },
      },
      media: media(0),
    });
    const headings = {
      business: "Visit the bakery",
      creator: "Studio links",
      musician: "Music and shows",
    };
    const links = card(headings[layout], {
      actions: labels.map((label, index) => action(label, `links/${index + 1}`, !index)),
      card: { appearance: "none", interaction: "static", type: "ghost" },
      media: media(1, "1:1"),
    });
    return [
      group(layout === "business" ? "stack" : layout === "creator" ? "grid" : "split", [
        feature,
        links,
      ]),
    ];
  }

  return [
    preset(
      "Pull quote essay",
      {
        description: "Field notes on designing public services with the people who use them.",
        title: text.title,
        variant: "display",
      },
      [
        group("grid", [
          { body: opening ?? "", heading: "Watch the workarounds", id: id(), kind: "text" },
          { body: `> ${quote ?? ""}`, format: "markdown", id: id(), kind: "text" },
        ]),
      ],
    ),
    preset(
      "Specimen board",
      {
        description: custom.description,
        title: custom.title,
        variant: "display-sm",
      },
      [
        group(
          "grid",
          custom.items.map(({ title, body }, index) =>
            card(title, { body, card: { presentation: { kind: "project" } }, media: media(index) }),
          ),
        ),
      ],
    ),
    preset("Project facts row", factsHeading, [projectFacts("row")]),
    preset("Project facts stack", factsHeading, [projectFacts("stack")]),
    preset(
      "Featured article",
      {
        description: "A field guide to paying attention.",
        eyebrow: "Fieldnotes / Cover story",
        title: "Small things, big feelings.",
        variant: "display",
      },
      [
        card("Cover story", {
          actions: [action("Read the essay", "fieldnotes/small-things-big-feelings", true)],
          body: "A kettle on the stove, shifting window light, a table set for one. An essay on the details that make a room our own.",
          card: {
            presentation: {
              kind: "content",
              layout: approved.length ? "split" : "stacked",
              treatment: "minimal",
            },
          },
          media: media(0),
        }),
      ],
    ),
    preset(
      "Issue index",
      {
        description: "Three stories on place and how we live.",
        title: "Inside this issue",
      },
      [
        group(
          "row",
          issue.map(([title, description, body, slug], index) =>
            card(title, {
              actions: [action(`Read ${title}`, `fieldnotes/${slug}`)],
              body,
              card: { presentation: { kind: "project" } },
              description,
              media: media(index),
            }),
          ),
        ),
      ],
    ),
    preset(
      "Collection showcase",
      {
        description: "Six objects and prints from the studio collection.",
        eyebrow: "Current collection",
        title: "Objects for everyday rituals",
      },
      [
        group(
          "grid",
          collection.map(([title, description], index) =>
            card(title, {
              card: { interaction: "static", presentation: { kind: "project" } },
              description,
              media: media(index),
            }),
          ),
        ),
      ],
    ),
    preset(
      "Business links",
      {
        description: "Neighbourhood bakery · open from 07:00.",
        title: "Fern & Flour",
      },
      social("business", "This week’s bake", "Cardamom knots, rye with seeds", [
        "Order for Saturday",
        "Find the shop",
        "Opening hours",
        "Say hello",
      ]),
    ),
    preset(
      "Creator links",
      {
        description: "Illustrator. New zine every second month.",
        title: "Noa Peretz",
      },
      social("creator", "Issue 4 is out", "Read the preview", [
        "Shop the zines",
        "Commission notes",
        "Newsletter",
        "Instagram",
      ]),
    ),
    preset(
      "Musician links",
      {
        description: "Four friends, one rehearsal room.",
        title: "Low Tide Club",
      },
      social("musician", "“Late Ferry” single", "Listen on your service", [
        "Listen now",
        "Tour dates",
        "Merch table",
        "Mailing list",
      ]),
    ),
  ];
}
