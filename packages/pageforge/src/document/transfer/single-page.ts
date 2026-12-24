import {
  type PageForgePlacement,
  type PageForgeSection,
  pageForgeSiteSchema,
} from "@internal/types";

export type Slot = {
  section: PageForgeSection;
  region: PageForgePlacement["region"];
  visible?: boolean;
};

const layoutVariants = {
  cta: "button",
  gallery: "grid",
  hero: "stacked",
  list: "features",
  text: "prose",
} as const;

export function localIds() {
  let next = 1;
  return () => `70000000-0000-4000-8000-${String(next++).padStart(12, "0")}`;
}

export function singlePage(title: string, slots: Slot[], language = "en") {
  const nextId = localIds();
  const id = nextId();
  const sections = slots.map(({ section }) => ({ document: section, id: nextId() }));
  const placements = sections.map(({ document, id }, index) => ({
    id: nextId(),
    presentation: { surface: "plain", variant: layoutVariants[document.kind], width: "contained" },
    region: slots[index]?.region,
    sectionId: id,
    visible: slots[index]?.visible ?? true,
  }));
  return pageForgeSiteSchema.parse({
    pages: [
      {
        document: {
          layout: slots.some(({ region }) => region === "aside") ? "split-scroll" : "flow",
          placements,
          schemaVersion: 1,
          title: "Home",
        },
        id,
        sections,
        slug: "home",
      },
    ],
    settings: {
      homePageId: id,
      language,
      navigation: [id],
      schemaVersion: 1,
      theme: "system",
      title,
    },
  });
}
