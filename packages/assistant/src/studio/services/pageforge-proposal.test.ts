import { describe, expect, it } from "vitest";

import type { PageForgeSection } from "@shared/lib/schemas/pageforge";

import { buildPageForgeSiteProposal, editPageForgeSectionCopy } from "./pageforge-proposal";

const hero = {
  body: "Original",
  heading: "Welcome",
  image: { alt: "Original image", assetId: "77700000-0000-4000-8000-000000000001" },
  kind: "hero",
  schemaVersion: 1,
} satisfies PageForgeSection;

describe("PageForge assistant proposals", () => {
  it("assembles a validated two-page proposal with an internal action", () => {
    const proposal = buildPageForgeSiteProposal(
      {
        missingFacts: ["Opening hours"],
        pages: [
          {
            blocks: [
              {
                body: "A small studio",
                heading: "Welcome",
                kind: "hero",
                label: "",
                region: "hero",
                target: "",
              },
              {
                body: "",
                heading: "",
                kind: "cta",
                label: "See services",
                region: "main",
                target: "services",
              },
            ],
            layout: "cover",
            slug: "home",
            title: "Home",
          },
          {
            blocks: [
              {
                body: "Design workshops",
                heading: "Services",
                kind: "text",
                label: "",
                region: "main",
                target: "",
              },
            ],
            layout: "flow",
            slug: "services",
            title: "Services",
          },
        ],
        summary: "A two-page studio site",
        title: "Fictional studio",
      },
      5,
    );
    expect(proposal.draft.settings.homePageId).toBe(proposal.draft.pages[0]?.id);
    expect(proposal.draft.pages[0]?.sections[1]?.document).toMatchObject({
      destination: { pageId: proposal.draft.pages[1]?.id, type: "page" },
    });
    expect(proposal.missingFacts).toEqual(["Opening hours"]);
  });

  it("rejects an invalid section kind and an over-limit proposal", () => {
    const input = {
      missingFacts: [],
      pages: [
        {
          blocks: [
            { body: "", heading: "", kind: "script", label: "", region: "hero", target: "" },
          ],
          layout: "flow",
          slug: "home",
          title: "Home",
        },
      ],
      summary: "Fixture",
      title: "Fixture",
    };
    expect(() => buildPageForgeSiteProposal(input, 1)).toThrow();
    expect(() =>
      buildPageForgeSiteProposal(
        {
          ...input,
          pages: ["home", "about"].map((slug) => ({
            blocks: [{ ...input.pages[0]?.blocks[0], heading: "Valid heading", kind: "hero" }],
            layout: "flow",
            slug,
            title: "Page",
          })),
        },
        1,
      ),
    ).toThrow();
  });

  it("keeps the existing target's protected fields and changes only the requested copy", () => {
    const change = editPageForgeSectionCopy(hero, {
      body: "New copy",
      heading: "Refined heading",
      label: "",
      missingFacts: [],
      summary: "Refined the wording",
    });
    expect(change.section).toEqual({ ...hero, body: "New copy", heading: "Refined heading" });
  });
});
