import {
  type PageForgeAsset,
  type PageForgeSectionDraft,
  type PageForgeSectionNode,
  pageForgeGalleryLimits,
  pageForgeSectionDraftSchema,
} from "@internal/types/page";

import type { SearchLayout } from "../../document/sections/block-layout";

type Card = Extract<PageForgeSectionNode, { kind: "card" }>;
type Header = NonNullable<PageForgeSectionDraft["document"]["header"]>;
type RecordFields = readonly [title: string, category: string, body: string];
const id = () => crypto.randomUUID();

// Editable examples from the posts, collection grid and property stories at 6131d196.
// The visitor sees the owner's saved cards. No listing feed or destination is implied.
const homes = [
  ["Garden house, Uplands", "For sale", "€385,000 · 3 bed · 1 bath · 124 m² · 1998"],
  ["Brick block flat, Old Town", "To rent", "€1,150 / month · 2 bed · 1 bath · 78 m² · 3rd floor"],
  ["Low house on the water", "For sale", "€620,000 · 4 bed · 2 bath · 190 m² · 2014"],
] as const;

const listings = {
  description: "Browse curated roles and see which ones are accepting applications.",
  title: "Published listings",
};

export const samplePostingLabel = "View sample posting";

// The draft requires a destination even for a disabled button. Keep this local
// until the owner supplies a posting URL and explicitly enables the action.
function publicRoles(layout: "cards" | "index"): Card[] {
  const compact = layout === "index";
  const surface = (): Card["card"] => ({
    interaction: "static",
    presentation: { kind: "content", size: compact ? "sm" : "md", treatment: "minimal" },
  });
  return [
    {
      actions: [
        {
          destination: { anchor: "posting", type: "anchor" },
          disabled: true,
          id: id(),
          kind: "studio-button",
          label: samplePostingLabel,
          style: "primary",
        },
      ],
      body: compact
        ? "Sample studio · Remote"
        : "Sample studio · Remote\nFull time · English and Turkish editorial work.",
      card: surface(),
      description: "Open roles",
      id: id(),
      kind: "card",
      title: "Content designer",
    },
    {
      body: compact
        ? "Sample team · Hybrid\nApplications are closed."
        : "Sample team · Hybrid\nFront-end systems and documentation.\nApplications are closed.",
      card: surface(),
      description: "Closed",
      id: id(),
      kind: "card",
      title: "Design systems engineer",
    },
  ];
}

export function searchLayouts(assets: PageForgeAsset[]) {
  const approved = assets.filter((asset) => asset.status === "approved");
  function preset(
    kind: string,
    collection: SearchLayout,
    header: Header,
    items: readonly (RecordFields | Card)[],
  ) {
    const children = items.map((item, index): Card => {
      if ("kind" in item) return item;
      const [title, description, body] = item;
      const asset = approved[index];
      const media: Card["media"] = asset
        ? {
            alt: asset.label.slice(0, pageForgeGalleryLimits.alt),
            aspect: collection === "filtered-grid" ? "1:1" : "3:2",
            assetId: asset.id,
            crop: "fit",
          }
        : undefined;
      const article = collection === "filtered-index";
      return {
        body,
        card: {
          interaction: "static",
          presentation: article
            ? { kind: "content", layout: media ? "split" : "stacked", treatment: "minimal" }
            : { kind: "project" },
        },
        description,
        id: id(),
        kind: "card",
        ...(media && { media }),
        title,
      };
    });
    const draft = pageForgeSectionDraftSchema.parse({
      document: {
        content: [{ children, collection, id: id(), kind: "group", layout: "stack" }],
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

  return [
    preset(
      "Filtered index",
      "filtered-index",
      {
        description: "Essays on places, objects and everyday life.",
        eyebrow: "Fieldnotes",
        title: "Browse the archive",
      },
      [
        ["Paying attention.", "Words", "On noticing the ordinary."],
        ["A room by the sea.", "Places", "Notes from a quiet month."],
        ["The long table.", "Living", "Why we linger."],
      ],
    ),
    preset("Filtered shop grid", "filtered-grid", { title: "Some things are just fun to have." }, [
      ["Wobble cup", "Table", "€18"],
      ["Sunny lamp", "Light", "€64"],
      ["Loop tray", "Desk", "€24"],
      ["Wave vase", "Table", "€32"],
    ]),
    preset(
      "Search hero",
      "search-hero",
      { title: "Find a place to call home.", variant: "display" },
      homes,
    ),
    preset("Searchable listings", "search-listings", { title: "Available homes" }, homes),
    preset("Public role cards", "filtered-index", listings, publicRoles("cards")),
    preset("Public role index", "filtered-index", listings, publicRoles("index")),
  ];
}
