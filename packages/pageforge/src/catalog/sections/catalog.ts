import {
  type PageForgeAsset,
  type PageForgeSectionDraft,
  pageForgeGalleryLimits,
} from "@internal/types/page";

import { createSection, readSection, serializeSection } from "../../document/sections/documents";
import { createSectionPreset } from "../../document/sections/presets";
import { catalogRecipes } from "./catalog-recipes";
import { catalogVariations } from "./catalog-variations";
import { editorialLayouts } from "./editorial-layouts";
import { motionLayouts } from "./motion-layouts";
import { searchLayouts } from "./search-layouts";
import { timeLayouts } from "./time-layouts";

const copy = {
  Contact: ["Let’s work together.", "hello@mira.example"],
  Heading: ["Selected work, 2024–2026", "Research tools, identities, and editorial experiments."],
  Hero: [
    "Identity, type & digital design.",
    "I build visual identities and digital experiences for cultural and independent brands.",
  ],
  Profile: [
    "Mira Sato",
    "I’m a designer and art director based in Tokyo. My work spans brand systems, typography and websites.",
  ],
  "Rich Text": [
    "A note on process",
    "Field notes on designing public services with the people who use them.",
  ],
  Work: ["Selected work", ""],
} as const;
const kinds = [
  "Services",
  "Hero",
  "Profile",
  "Work",
  "Contact",
  "Gallery",
  "FAQ",
  "Mixed",
  "Heading",
  "Rich Text",
] as const;
type Kind = (typeof kinds)[number];
const id = () => crypto.randomUUID();

function sample(kind: Kind, assets: PageForgeAsset[]) {
  if (kind === "Services" || kind === "FAQ")
    return createSectionPreset({ kind: kind === "Services" ? "services" : "faq" }, id);
  if (kind === "Mixed" || kind === "Gallery") {
    if (!assets.length) return;
    const images = assets.slice(0, 4).map((asset) => ({
      alt: asset.label.slice(0, pageForgeGalleryLimits.alt),
      assetId: asset.id,
    }));
    const section = createSectionPreset(
      { images, kind: kind === "Mixed" ? "mixed" : "gallery" },
      id,
    );
    if (kind === "Gallery") section.document.header = { title: "At our table" };
    return section;
  }
  const section = createSection(id(), kind);
  const [title, description] = copy[kind];
  section.document.header = { description: description || undefined, title };
  if (kind === "Work") {
    section.document.content = [
      ["Orbit Studio", "Visual identity · 2026"],
      ["Edition No. 7", "Art direction · 2025"],
      ["Atlas", "Digital product · 2025"],
      ["Signal", "Editorial design · 2024"],
    ].map(([heading, body]) => ({ body: body ?? "", heading, id: id(), kind: "text" }));
  }
  if (kind === "Rich Text")
    section.document.content.push({
      body: "I start by observing how people use the existing service. Their workarounds often tell me where a redesign can help.",
      heading: "Watch the workarounds",
      id: id(),
      kind: "text",
    });
  return section;
}

// Inside a section the existing header, footer and local styles stay in place.
// Convert any introduction to an editable text block and preview only what will be added.
function asBlocks(section: PageForgeSectionDraft) {
  const { header, content, cover } = section.document;
  const draft = createSection(section.id);
  if (cover?.enabled) {
    const { enabled: _, ...media } = cover;
    draft.document.content.push({ id: id(), kind: "media", media });
  }
  if (header?.title)
    draft.document.content.push({
      body: header.description ?? "",
      heading: header.title,
      id: id(),
      kind: "text",
    });
  draft.document.content.push(...content);
  // Insertion commands distinguish explicit resets from omitted optional fields.
  return readSection(serializeSection(draft));
}

export function createSectionCatalog(assets: PageForgeAsset[], asContent = false) {
  const eligible = assets.filter((asset) => asset.status !== "revoked");
  const originals = kinds.map((kind) => {
    const section = sample(kind, eligible);
    return {
      draft: section,
      kind,
      subtitle:
        section?.document.header?.title ?? (kind === "Gallery" ? "At our table" : "In the kitchen"),
    };
  });
  return [
    ...originals,
    ...catalogRecipes(eligible),
    ...catalogVariations(eligible),
    ...editorialLayouts(eligible),
    ...searchLayouts(eligible),
    ...timeLayouts(eligible),
    ...motionLayouts(eligible),
  ].map(({ draft, ...entry }) => ({
    ...entry,
    draft: draft && asContent ? asBlocks(draft) : draft,
  }));
}
