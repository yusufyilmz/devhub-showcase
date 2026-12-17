import {
  type PageForgeSectionNode as Node,
  type PageForgeAsset,
  type PageForgeSectionDraft,
  pageForgeGalleryLimits,
  pageForgeSectionDraftSchema,
} from "@shared/types/page";

import { archivedExamples } from "./catalog-examples";
import { publicEditorialExamples, publicEditorialRecipes } from "./public-examples";
import { sampleExamples, sampleRecipes } from "./sample-content";
import { type StoryContent, sectionContent } from "./section-content";

type Group = Extract<Node, { kind: "group" }>;
type Card = Extract<Node, { kind: "card" }>;
type Item = NonNullable<StoryContent["items"]>[number];
type Document = PageForgeSectionDraft["document"];

// Keep monetary text as supplied, including the billing unit. Only explicit
// comparison markers are interpreted by the table, never the price or period.
const offers = {
  programme: {
    description: "Sample fees for independent study and guided workshops.",
    items: [
      {
        body: "Study at your own pace.",
        details: ["Course materials", "Portfolio review — ✕"],
        period: "per term",
        title: "Independent",
        value: "€180",
      },
      {
        body: "Meet the studio team each week.",
        details: ["Course materials", "Portfolio review"],
        period: "per term",
        title: "Guided",
        value: "€420",
      },
    ],
    title: "Design programme",
  },
  subscription: {
    description: "Example monthly membership rates.",
    items: [
      {
        body: "Follow the studio journal.",
        details: ["Monthly issue", "Archive — ✕"],
        period: "per month",
        title: "Reader",
        value: "€8",
      },
      {
        body: "Explore the full collection.",
        details: ["Monthly issue", "Archive"],
        period: "per month",
        title: "Member",
        value: "€18",
      },
    ],
    title: "Studio subscriptions",
  },
  tickets: {
    description: "Sample admission options for the studio open day.",
    items: [
      {
        body: "Morning admission",
        details: ["Studio tour"],
        period: "per guest",
        title: "Early entry",
        url: "https://example.test/tickets/early",
        value: "€15",
      },
      {
        body: "All-day admission",
        details: ["Studio tour", "Afternoon workshop"],
        period: "per guest",
        title: "Day pass",
        url: "https://example.test/tickets/day",
        value: "€30",
      },
    ],
    title: "Workshop tickets",
  },
  workshop: {
    description: "Choose the workshop format that suits your team.",
    items: [
      {
        body: "",
        details: ["Participants — Up to 6", "Follow-up call — ✕", "Workshop materials"],
        period: "per team",
        title: "Essentials",
        url: "https://example.test/essentials",
        value: "€280",
      },
      {
        body: "",
        details: ["Participants — Up to 12", "Workshop materials"],
        period: "per team",
        title: "Facilitated",
        url: "https://example.test/facilitated",
        value: "€520",
      },
    ],
    title: "Compare workshop offers",
  },
} satisfies Record<string, StoryContent>;

// Use example media names only to locate image slots. Never persist an example URL.
const examples = {
  ...sectionContent((file) => file),
  ...archivedExamples,
  ...offers,
  ...publicEditorialExamples,
  ...sampleExamples,
};
type Recipe = {
  source: keyof typeof examples;
  kind: string;
  collection?: Group["collection"];
  layout?: Group["layout"];
};
const recipes: Recipe[] = [
  { kind: "Service cards", source: "service-cards" },
  { collection: "list", kind: "Service list", source: "services" },
  { collection: "gallery", kind: "Service gallery", source: "services" },
  { collection: "carousel", kind: "Service carousel", source: "services" },
  { collection: "accordion", kind: "Service accordion", source: "services" },
  { collection: "tabs", kind: "Service tabs", source: "services" },
  { collection: "numbered", kind: "Numbered services", source: "editorial-services" },
  { collection: "index", kind: "Service index", source: "service-index" },
  { collection: "packages", kind: "Service packages", source: "service-packages" },
  { collection: "bento", kind: "Features · Product Bento", source: "features" },
  { collection: "walkthrough", kind: "Features · Walkthrough", source: "features" },
  { kind: "Pricing", source: "pricing" },
  { collection: "comparison", kind: "Pricing comparison", source: "pricing" },
  { collection: "comparison", kind: "Plan comparison", source: "plans" },
  { collection: "comparison", kind: "Workshop comparison", source: "workshop" },
  { collection: "packages", kind: "Subscription plans", source: "subscription" },
  { collection: "packages", kind: "Tickets", source: "tickets" },
  { collection: "packages", kind: "Programme", source: "programme" },
  { collection: "packages", kind: "Workshop plans", source: "plans" },
  { kind: "Personal hero", source: "hero" },
  { kind: "About hero", source: "about-hero" },
  { kind: "About", source: "about" },
  { collection: "facts", kind: "Studio profile", source: "profile" },
  { kind: "Team", source: "team" },
  { kind: "Projects", layout: "row", source: "projects" },
  { kind: "Case study", source: "case-study" },
  { kind: "Languages", layout: "row", source: "languages" },
  { collection: "timeline", kind: "Project timeline", layout: "stack", source: "timeline" },
  { kind: "Technical skills", layout: "row", source: "technical-skills" },
  { collection: "timeline", kind: "Work experience", layout: "stack", source: "work-experience" },
  { collection: "timeline", kind: "Studies", layout: "stack", source: "studies" },
  { kind: "Programs", layout: "row", source: "programs" },
  { kind: "Featured program", layout: "split", source: "featured-program" },
  { kind: "Research and teaching", source: "research" },
  { kind: "Courses by term", layout: "stack", source: "courses" },
  { kind: "Accordion section", source: "accordion" },
  { kind: "Tabbed section", source: "tabs" },
  { kind: "Custom content", source: "custom" },
  { kind: "Showcase", layout: "split", source: "showcase" },
  { kind: "Gallery grid", source: "gallery-grid" },
  { kind: "Studio journal", layout: "stack", source: "blog-page" },
  { kind: "Post cards", source: "posts-grid" },
  { kind: "YouTube video", source: "youtube" },
  { collection: "facts", kind: "Contact information", source: "contact-info" },
  { kind: "Call to action", source: "cta" },
  { kind: "Social links", source: "social-links" },
  { kind: "Project FAQ", source: "faq" },
  { collection: "steps", kind: "How to", source: "how-to" },
  { collection: "steps", kind: "Quickstart", source: "quickstart" },
  { kind: "Legal text", source: "legal-text" },
  { kind: "Table of contents", source: "table-of-contents" },
  { collection: "metrics", kind: "Project dashboard", layout: "row", source: "dashboard" },
  { kind: "Menu", layout: "stack", source: "menu" },
  { kind: "Shop items", source: "shop-items" },
  { collection: "facts", kind: "Property", source: "property" },
  { kind: "Upcoming events", layout: "stack", source: "events" },
  { kind: "Weekly sessions", layout: "stack", source: "weekly-sessions" },
  { kind: "Calendar link", source: "calendar-link" },
  { collection: "quotes", kind: "Testimonials", source: "testimonials" },
  { collection: "quotes", kind: "Project spotlight", layout: "split", source: "testimonials" },
  { kind: "Awards", source: "awards" },
  { collection: "metrics", kind: "Stats", layout: "row", source: "stats" },
  { kind: "Clients", source: "clients" },
  { kind: "Trainer programs", source: "trainer-programs" },
  { kind: "Open roles", source: "careers" },
  ...publicEditorialRecipes,
  ...sampleRecipes,
];

function media(asset?: PageForgeAsset): Card["media"] {
  if (!asset) return undefined;
  return {
    alt: asset.label.slice(0, pageForgeGalleryLimits.alt),
    assetId: asset.id,
    crop: "fit",
  };
}

function decoration({ source, collection }: Recipe): Document["background"] {
  if (collection === "bento") return { effect: "aurora", lighting: "ambient" };
  if (collection === "walkthrough") return { effect: "spotlight", lighting: "edge" };
  if (collection === "packages") return { effect: "mesh", surface: "muted" };
  if (source === "pricing") return { effect: "grid" };
  if (source === "hero" || source === "about-hero") return { effect: "aurora" };
  return undefined;
}

function presentation({ source, collection, layout }: Recipe, index: number): Card["card"] {
  if (source === "features")
    return {
      borderEffect: "gradient",
      interaction: "static",
      motion: "entrance",
      motionDelay: index * 80,
      type: index === 0 ? "elevated" : "outline",
    };
  if (source === "plans" || source === "pricing" || Object.hasOwn(offers, source))
    return index === 0
      ? { borderEffect: "gradient", interaction: "static", type: "outline" }
      : {
          borderEffect: "gradient",
          lighting: "accent",
          motion: "entrance",
          shimmer: true,
          type: "elevated",
        };
  if (source === "testimonials") return { fontStyle: "italic", type: "subtle" };
  if (
    layout === "stack" ||
    collection === "index" ||
    collection === "list" ||
    collection === "numbered"
  )
    return { accent: "left", interaction: "static", type: "ghost" };
  if (source === "services" || source === "service-cards" || source === "service-packages")
    return { borderEffect: "gradient", motion: "entrance", type: "outline" };
  return { type: "outline" };
}

const id = () => crypto.randomUUID();

function entry(
  recipe: Recipe,
  item: Item,
  index: number,
  asset?: PageForgeAsset,
): Card | Extract<Node, { kind: "service" }> {
  const { source, collection } = recipe;
  const meta = [item.value, item.period].filter(Boolean).join(" · ") || undefined;
  const disabled = source === "tickets" && index === 0;
  const actions: Card["actions"] = item.url
    ? [
        {
          destination: { type: "external", url: item.url },
          disabled,
          id: id(),
          kind: "button",
          label: disabled
            ? "Sold out"
            : Object.hasOwn(offers, source)
              ? `Choose ${item.title}`
              : item.title,
        },
      ]
    : undefined;
  const props = {
    actions,
    card: presentation(recipe, index),
    id: id(),
    media:
      item.imageUrl || collection === "gallery" || source === "team" || source === "profile"
        ? media(asset)
        : undefined,
  };
  if (
    [
      "services",
      "service-cards",
      "editorial-services",
      "service-index",
      "service-packages",
      "pricing",
      "plans",
    ].includes(source) ||
    Object.hasOwn(offers, source)
  )
    return {
      ...props,
      details: item.details?.slice(),
      item: { body: item.body, highlight: props.card?.shimmer, meta, title: item.title },
      kind: "service",
    };
  const body = [item.body, item.code && `\`\`\`sh\n${item.code}\n\`\`\``]
    .filter(Boolean)
    .join("\n\n");
  return { ...props, body, description: meta, kind: "card", title: item.title };
}

function collectionBlocks(recipe: Recipe, items: Item[], assets: PageForgeAsset[]): Node[] {
  const { source, collection, layout = "grid" } = recipe;
  if (source === "accordion" || source === "tabs" || source === "faq")
    return [
      {
        id: id(),
        items: items.map((item) => ({ answer: item.body, id: id(), question: item.title })),
        kind: "faq",
        layout: source === "tabs" ? "tabs" : "accordion",
      },
    ];
  if (source === "legal-text" || source === "about")
    return items.map(({ body, title }) => ({ body, heading: title, id: id(), kind: "text" }));
  if (source === "youtube")
    return items.flatMap((item) => {
      const youtubeId = item.url && new URL(item.url).searchParams.get("v");
      return youtubeId
        ? [{ id: id(), kind: "video", poster: media(assets[0]), title: item.title, youtubeId }]
        : [];
    });
  const children = items.map((item, index) => entry(recipe, item, index, assets[index]));
  return children.length < 2 && !collection
    ? children
    : [
        {
          children,
          collection,
          id: id(),
          kind: "group",
          layout,
          smallScreens: "stack",
        },
      ];
}

function blocks(recipe: Recipe, items: Item[], assets: PageForgeAsset[]): Node[] {
  switch (recipe.source) {
    case "testimonials":
      if (recipe.layout === "split")
        return collectionBlocks(
          recipe,
          items.slice(0, 1).map((item) => ({ ...item, imageUrl: "atlas-interface" })),
          assets,
        );
      break;
    case "table-of-contents": {
      const chapters = examples.projects.items.map(({ title, body }) => ({
        body,
        heading: title,
        id: id(),
        kind: "text" as const,
      }));
      // A single group inserts links and their targets in one atomic command.
      return [
        {
          children: [
            {
              id: id(),
              items: chapters.map(({ heading, id: nodeId }) => ({
                destination: { nodeId, type: "node" },
                id: id(),
                label: heading,
              })),
              kind: "links",
            },
            ...chapters,
          ],
          id: id(),
          kind: "group",
          layout: "stack",
        },
      ];
    }
    case "gallery-grid":
      if (assets.length)
        return [
          {
            id: id(),
            images: assets.slice(0, items.length).map((asset) => ({
              alt: asset.label.slice(0, pageForgeGalleryLimits.alt),
              assetId: asset.id,
              crop: "fit",
              id: id(),
            })),
            kind: "gallery",
            layout: "grid",
          },
        ];
      break;
    case "research":
      return [
        ...collectionBlocks(recipe, items, assets),
        { body: "", heading: "Teaching", id: id(), kind: "text" },
        ...collectionBlocks(
          { kind: "Courses by term", source: "courses" },
          examples.courses.items,
          assets,
        ),
      ];
    case "case-study":
      return [
        {
          children: [
            ["Role", "Design and front end"],
            ["Team", "Two people"],
            ["Length", "Fourteen weeks"],
            ["Status", "Concept study"],
          ].map(([title, body]) => ({ body, id: id(), kind: "card", title: title ?? "" })),
          collection: "facts",
          id: id(),
          kind: "group",
          layout: "grid",
        },
        ...items.map(({ title, body }) => ({
          body,
          heading: title,
          id: id(),
          kind: "text" as const,
        })),
      ];
  }
  return collectionBlocks(recipe, items, assets);
}

function materialize(recipe: Recipe, assets: PageForgeAsset[]): PageForgeSectionDraft {
  const { source, kind, collection } = recipe;
  const { title, description, items, options }: StoryContent = examples[source];
  const hero = source === "hero" || source === "about-hero";
  const cover = (options?.mediaUrl || source === "case-study") && media(assets[0]);
  return pageForgeSectionDraftSchema.parse({
    document: {
      alignment: options?.alignment,
      background: decoration(recipe),
      content: blocks(recipe, items ?? [], assets),
      cover: cover ? { ...cover, enabled: true } : undefined,
      header: hero ? { description, level: 1, title, variant: "display" } : { description, title },
      kind: "composition",
      name: kind,
      preset: {
        key:
          recipe.source === "testimonials" && recipe.layout === "split"
            ? "project-spotlight"
            : [source, collection].filter(Boolean).join("-"),
        version: 1,
      },
      schemaVersion: 2,
    },
    id: id(),
  });
}

export function catalogRecipes(assets: PageForgeAsset[]) {
  return recipes.map((recipe) => ({
    draft:
      recipe.source === "gallery-grid" && !assets.length ? undefined : materialize(recipe, assets),
    kind: recipe.kind,
    subtitle:
      Object.hasOwn(sampleExamples, recipe.source) ||
      Object.hasOwn(publicEditorialExamples, recipe.source)
        ? `Sample · ${examples[recipe.source].title}`
        : examples[recipe.source].title,
  }));
}
