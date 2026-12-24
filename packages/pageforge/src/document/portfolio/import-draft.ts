import type { PortfolioProfile } from "@internal/types";

import { type Slot, singlePage } from "../transfer/single-page";

export const portfolioTransferFields = ["name", "headline", "intro", "projects"] as const;

export function importPortfolioDraft(
  profile: PortfolioProfile,
  selected: readonly (typeof portfolioTransferFields)[number][],
) {
  const name = selected.includes("name") ? profile.name.trim().slice(0, 120) : "";
  const heading = name || "Portfolio";
  const body = selected.includes("headline") ? profile.title.slice(0, 3000) : undefined;
  const slots: Slot[] = [
    { region: "hero", section: { body, heading, kind: "hero", schemaVersion: 1 } },
  ];
  if (selected.includes("intro")) {
    const intro = [profile.summary, ...profile.about].filter(Boolean).join("\n\n").slice(0, 12_000);
    if (intro)
      slots.push({
        region: "main",
        section: { body: intro, heading: "About", kind: "text", schemaVersion: 1 },
      });
  }
  if (selected.includes("projects")) {
    const projects = profile.projects
      .filter(({ public: visible }) => visible)
      .map(({ name, description }) => `${name}\n${description}`)
      .join("\n\n")
      .slice(0, 12_000);
    if (projects)
      slots.push({
        region: "main",
        section: { body: projects, heading: "Projects", kind: "text", schemaVersion: 1 },
      });
  }
  return singlePage(heading, slots, profile.portfolioLanguage);
}
