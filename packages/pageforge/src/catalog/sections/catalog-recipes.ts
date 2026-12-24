import {
  type PageForgeSectionNode as Node,
  type PageForgeAsset,
  type PageForgeSectionDraft,
  pageForgeGalleryLimits,
  pageForgeSectionDraftSchema,
} from "@internal/types/page";

import { archivedExamples } from "./catalog-examples";
import { portfolioExamples } from "./portfolio-examples";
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
  "project-offers": {
    description: "Compare scope, delivery and support before choosing.",
    items: [
      {
        body: "",
        details: [
          "Best for — One focused page",
          "Pages — 1 page",
          "Delivery — 1 week",
          "Revisions — 1 round",
          "Support — 7 days",
        ],
        title: "Essentials",
        value: "€900 / project",
      },
      {
        body: "",
        details: [
          "Best for — A complete small site",
          "Pages — Up to 5 pages",
          "Delivery — 3 weeks",
          "Revisions — 2 rounds",
          "Support — 30 days",
        ],
        title: "Complete",
        value: "€2,400 / project",
      },
    ],
    title: "Compare offers",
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
  "subscription-tiers": {
    description: "Sample plans only. Connect your own signup before publishing.",
    items: [
      { body: "One person", title: "Solo", value: "€0" },
      { body: "", period: "Per person, monthly", title: "Team", value: "€8" },
      { body: "Several teams", title: "Company", value: "Talk" },
    ],
    title: "Sample pricing",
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
  "training-programmes": {
    description: "",
    items: [
      { body: "Learn the lifts without ego.", period: "8 weeks · 2× week", title: "Foundation" },
      {
        body: "Conditioning that leaves you functional.",
        period: "6 weeks · 3× week",
        title: "Engine",
      },
      {
        body: "After a long break or an injury sign-off.",
        period: "10 weeks · 2× week",
        title: "Return",
      },
    ],
    title: "Programmes",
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
  ...portfolioExamples,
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
  { collection: "comparison", kind: "Project offers", source: "project-offers" },
  { collection: "packages", kind: "Training programmes", source: "training-programmes" },
  { collection: "packages", kind: "Subscription tiers", source: "subscription-tiers" },
  { kind: "Personal hero", source: "hero" },
  { kind: "About hero", source: "about-hero" },
  { kind: "Showcase hero", source: "hero-showcase" },
  { kind: "Split image hero", source: "hero-split" },
  { collection: "facts", kind: "Editorial hero", source: "hero-editorial" },
  { kind: "Photography hero", source: "hero-photography" },
  { kind: "Portfolio summary", source: "hero-summary" },
  { kind: "About", source: "about" },
  { kind: "About personal", source: "about-personal" },
  { kind: "About studio", source: "about-editorial" },
  { collection: "steps", kind: "Field notes", source: "field-notes" },
  { collection: "facts", kind: "Studio profile", source: "profile" },
  { kind: "Team", source: "team" },
  { kind: "Speaker grid", source: "speakers" },
  { kind: "Contributors", layout: "grid", source: "contributors" },
  { kind: "Projects", layout: "row", source: "projects" },
  { kind: "Featured project", source: "featured-project" },
  { collection: "index", kind: "Project index", source: "project-index" },
  { kind: "Featured collection", layout: "split", source: "featured-collection" },
  { kind: "Asymmetric gallery", layout: "masonry", source: "asymmetric-gallery" },
  { collection: "index", kind: "Case index", source: "case-index" },
  { kind: "Case study", source: "case-study" },
  { kind: "Languages", layout: "row", source: "languages" },
  { collection: "timeline", kind: "Project timeline", layout: "stack", source: "timeline" },
  { collection: "timeline", kind: "Publications", layout: "stack", source: "publications" },
  { collection: "timeline", kind: "Releases", layout: "stack", source: "releases" },
  { kind: "Technical skills", layout: "row", source: "technical-skills" },
  { kind: "Skill groups", source: "skill-groups" },
  { kind: "Skill cards", source: "skill-cards" },
  { collection: "list", kind: "Skill list", source: "skill-list" },
  { collection: "accordion", kind: "Skill accordion", source: "skill-accordion" },
  { collection: "timeline", kind: "Work experience", layout: "stack", source: "work-experience" },
  { collection: "accordion", kind: "Role dossier", source: "role-dossier" },
  { collection: "timeline", kind: "Career history", layout: "stack", source: "career-history" },
  { kind: "Diploma", source: "diploma" },
  { collection: "timeline", kind: "Studies", layout: "stack", source: "studies" },
  { kind: "Programs", layout: "grid", source: "programs" },
  { kind: "Featured program", layout: "split", source: "featured-program" },
  { kind: "Research and teaching", source: "research" },
  { kind: "Courses by term", layout: "split", source: "courses" },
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
  if (source === "hero-photography") return { effect: "grain", surface: "muted" };
  if (source === "hero-editorial" || source === "editorial-services" || source === "field-notes")
    return { borderEffect: "gradient", composition: "editorial" };
  if (source === "hero-split" || source === "hero-showcase" || source === "subscription-tiers")
    return { effect: "aurora", lighting: "ambient" };
  if (
    source === "training-programmes" ||
    source === "hero-summary" ||
    source === "featured-program"
  )
    return { effect: "spotlight", lighting: "edge" };
  if (source === "project-offers") return { effect: "grid" };
  if (collection === "packages") return { effect: "mesh", surface: "muted" };
  if (source === "pricing") return { effect: "grid" };
  if (source === "hero" || source === "about-hero") return { effect: "aurora" };
  return undefined;
}

function offerSurface(source: Recipe["source"], index: number): Card["card"] {
  // Only the middle tier in the subscription story and second offer in the
  // paired pricing stories carry emphasis. A third tier must stay static.
  if (index !== 1 || source === "training-programmes" || source === "project-offers")
    return { borderEffect: "gradient", interaction: "static", type: "outline" };
  return {
    borderEffect: "gradient",
    lighting: "accent",
    motion: "entrance",
    shimmer: true,
    type: "elevated",
  };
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
    return offerSurface(source, index);
  if (source === "testimonials") return { fontStyle: "italic", type: "subtle" };
  if (source === "featured-collection" || source === "featured-program")
    return index === 0
      ? { borderEffect: "gradient", lighting: "edge", motion: "entrance", type: "elevated" }
      : { type: "subtle" };
  if (source === "speakers" || source === "team")
    return {
      borderEffect: "gradient",
      motion: "entrance",
      motionDelay: index * 60,
      type: "outline",
    };
  if (source === "contributors") return { interaction: "static", type: "ghost" };
  if (source === "hero-showcase" || source === "diploma")
    return { borderEffect: "gradient", motion: "entrance", type: "elevated" };
  if (
    layout === "stack" ||
    collection === "index" ||
    collection === "list" ||
    collection === "numbered"
  )
    return { accent: "left", interaction: "static", type: "ghost" };
  if (
    source === "services" ||
    source === "service-cards" ||
    source === "service-packages" ||
    source === "skill-groups"
  )
    return { borderEffect: "gradient", motion: "entrance", type: "outline" };
  return { type: "outline" };
}

const id = () => crypto.randomUUID();

function articleLinks(index: number): Card["actions"] {
  return [
    {
      id: id(),
      items: ["PDF", "Data", "Cite"].map((label) => ({
        destination: {
          type: "external",
          url: `https://example.com/publications/publications-${index + 1}/${label.toLowerCase()}`,
        },
        id: id(),
        label,
      })),
      kind: "quick-links",
    },
  ];
}

function itemMedia(
  { source, collection }: Recipe,
  item: Item,
  asset?: PageForgeAsset,
): Card["media"] {
  const image = media(asset);
  if (!image) return;
  if (["team", "profile", "speakers", "contributors", "about-personal"].includes(source))
    return { ...image, aspect: "1:1" };
  if (source === "programs" || source === "featured-program") return { ...image, aspect: "3:2" };
  return item.imageUrl || collection === "gallery" ? image : undefined;
}

function cardStyle(recipe: Recipe, index: number, image: Card["media"]): Card["card"] {
  const { source } = recipe;
  const style = presentation(recipe, index);
  if (
    [
      "featured-project",
      "featured-collection",
      "asymmetric-gallery",
      "hero-summary",
      "hero-showcase",
      "projects",
    ].includes(source)
  )
    return { ...style, presentation: { kind: "project" } };
  if (source === "about-personal" || source === "about-editorial")
    return {
      ...style,
      layout: "plain",
      presentation: {
        kind: "content",
        layout: image ? "split" : "stacked",
        size: "lg",
        treatment: "minimal",
      },
    };
  return style;
}

function actionLabel(source: Recipe["source"], title: string, disabled: boolean) {
  if (source === "hero-showcase") return "Explore my work";
  if (source === "diploma") return "North Design School";
  if (source === "featured-project" || source === "hero-summary") return "View the Atlas archive";
  if (disabled) return "Sold out";
  return Object.hasOwn(offers, source) ? `Choose ${title}` : title;
}

function entry(
  recipe: Recipe,
  item: Item,
  index: number,
  asset?: PageForgeAsset,
): Card | Extract<Node, { kind: "service" }> {
  const { source, collection } = recipe;
  const meta = [item.value, item.period].filter(Boolean).join(" · ") || undefined;
  const disabled = source === "tickets" && index === 0;
  const actions: Card["actions"] =
    source === "publications"
      ? articleLinks(index)
      : item.url
        ? [
            {
              destination: { type: "external", url: item.url },
              disabled,
              id: id(),
              kind: "button",
              label: actionLabel(source, item.title, disabled),
            },
          ]
        : undefined;
  const image = itemMedia(recipe, item, asset);
  const props = {
    actions,
    card: cardStyle(recipe, index, image),
    id: id(),
    media: image,
  };
  if (
    [
      "services",
      "service-cards",
      "editorial-services",
      "service-packages",
      "pricing",
      "plans",
      "role-dossier",
    ].includes(source) ||
    source.startsWith("skill-") ||
    collection === "index" ||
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
  // Keep the featured entry first in reading order. A second, stacked column
  // carries the remaining items at wide sizes instead of wrapping a third column.
  if (
    (source === "featured-program" || source === "featured-collection") &&
    children[0] &&
    children.length > 1
  )
    return [
      {
        children: [
          children[0],
          { children: children.slice(1), id: id(), kind: "group", layout: "stack" },
        ],
        id: id(),
        kind: "group",
        layout: "split",
        leftPercent: 60,
        smallScreens: "stack",
      },
    ];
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
    case "downloads":
      // Site images grant no access to documents or profile CVs. Keep each
      // resource movable as a unit and hide unknown details until supplied.
      return items.map(({ title, body }) => ({
        children: [
          { body, heading: title, id: id(), kind: "text" },
          {
            children: [
              ...["File name", "File type", "File size"].map(
                (label): Card => ({
                  card: { interaction: "static", type: "ghost" },
                  description: "Not supplied",
                  enabled: false,
                  id: id(),
                  kind: "card",
                  title: label,
                }),
              ),
              {
                card: { interaction: "static", type: "subtle" },
                description: "File unavailable",
                id: id(),
                kind: "card",
                title: "Availability",
              },
            ],
            collection: "facts",
            gap: 8,
            id: id(),
            kind: "group",
            layout: "grid",
          },
        ],
        id: id(),
        kind: "group",
        layout: "split",
        leftPercent: 40,
        smallScreens: "stack",
      }));
    case "hero-split": {
      const art = media(assets[0]);
      const intro = { body: examples["hero-split"].description, id: id(), kind: "text" as const };
      if (!art) return [intro];
      return [
        {
          children: [intro, { id: id(), kind: "media", media: { ...art, aspect: "3:2" } }],
          id: id(),
          kind: "group",
          layout: "split",
          leftPercent: 42,
          smallScreens: "stack",
        },
      ];
    }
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
  const hero = source === "hero" || source === "about-hero" || source.startsWith("hero-");
  const cover = (options?.mediaUrl || source === "case-study") && media(assets[0]);
  return pageForgeSectionDraftSchema.parse({
    document: {
      alignment: options?.alignment,
      background: decoration(recipe),
      content: blocks(recipe, items ?? [], assets),
      cover: cover
        ? { ...cover, aspect: source === "hero-photography" ? "16:9" : undefined, enabled: true }
        : undefined,
      header: hero
        ? {
            description: source === "hero-split" ? undefined : description,
            eyebrow: source === "hero-summary" ? "Independent designer" : undefined,
            level: 1,
            title,
            variant: source === "hero-editorial" ? "display-lg" : "display",
          }
        : { description, title },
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
      width: source === "hero-photography" ? "full" : undefined,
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
