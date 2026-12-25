import type { SiteMockupData, SiteMockupKind } from "../displays/site-mockup/types";

const items = [
  { meta: "Product", name: "Atlas" },
  { meta: "Identity", name: "Orbit" },
];

const site = (kind: SiteMockupKind, extra: Partial<SiteMockupData>): SiteMockupData => ({
  accent: "cyan",
  headline: "Work that reads clearly",
  images: ["/examples/atlas-interface.svg", "/examples/orbit-brand.svg"],
  intro: "Selected work",
  items,
  kind,
  name: "Mira Vale",
  nav: ["Work", "About", "Contact"],
  theme: "studio",
  url: "miravale.example",
  ...extra,
});

export const siteFixtures: Record<SiteMockupKind, SiteMockupData> = {
  blog: site("blog", { accent: "red", theme: "paper" }),
  portfolio: site("portfolio", {}),
  restaurant: site("restaurant", { accent: "orange", theme: "dune" }),
  services: site("services", { accent: "pink", theme: "gloom" }),
  shop: site("shop", { accent: "moss", theme: "bloom" }),
};
