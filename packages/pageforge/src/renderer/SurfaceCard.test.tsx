import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it } from "vitest";

import { pageForgeSectionDraftSchema } from "@internal/types/page";

import { id } from "../__mocks__/fixtures";
import { readSection, serializeSection } from "../document/sections/documents";
import { ComposedSection } from "./ComposedSection";

function section(card: object, background?: object) {
  return pageForgeSectionDraftSchema.parse({
    document: {
      background,
      content: [
        {
          actions: [
            {
              destination: { type: "external", url: "https://example.com/learn" },
              id: id(3),
              kind: "button",
              label: "Learn more",
            },
          ],
          body: "Studio walks",
          card,
          description: "Oslo",
          id: id(2),
          kind: "card",
          media: { alt: "Portrait", assetId: id(4) },
          title: "Book club",
        },
      ],
      kind: "composition",
      schemaVersion: 2,
    },
    id: id(1),
  });
}

function html(card: object, background?: object) {
  const saved = readSection(serializeSection(section(card, background)));
  return renderToStaticMarkup(
    <ComposedSection
      assetUrl={(value) => `/images/${value}`}
      hrefForPage={() => undefined}
      section={saved}
      width="contained"
    />,
  );
}

describe("Saved card and background presentation", () => {
  it.each([
    [
      {
        kind: "content",
        layout: "overlay",
        overlay: "heavy",
        size: "lg",
        tone: "media",
        treatment: "gradient",
      },
      'data-slot="card-content-scrim"',
    ],
    [{ kind: "project" }, 'data-slot="card-project"'],
    [{ kind: "reveal", style: "rich" }, 'data-slot="reveal-card"'],
    [{ defaultOpen: true, kind: "text" }, 'data-slot="card-text-reveal"'],
    [{ kind: "tools" }, 'data-slot="card-tools"'],
    [{ kind: "hover", width: "wide" }, "data-card-preview"],
  ] as const)(
    "retains authored slots, validated actions and surface options for %o",
    (presentation, marker) => {
      const card = {
        accent: "left",
        accentGradient: { from: "primary", to: "accent" },
        accentSize: 6,
        appearance: "muted",
        layout: "custom",
        presentation,
        type: "glass",
      };
      const markup = html(card);
      for (const text of [
        marker,
        'data-appearance="muted"',
        'data-type="glass"',
        'data-layout="custom"',
        "width:6px",
        "var(--primary)",
        "Book club",
        "Studio walks",
        "Portrait",
        "Oslo",
      ])
        expect(markup).toContain(text);
      expect(markup.match(/href="https:\/\/example.com\/learn"/g)).toHaveLength(1);
      expect(html({ ...card, showBody: false, showDescription: false })).not.toMatch(
        /Oslo|Portrait|Studio walks|Learn more/,
      );
      expect(html({ ...card, showBody: false })).toContain("Book club");
    },
  );

  it("restores every decorative layer independently of the foreground", () => {
    const background = {
      customGradient: { height: 80, opacity: 0.4, type: "linear", width: 65 },
      image: "topo",
      lines: { size: 15 },
      mask: { radius: 80 },
      surface: "muted",
    };
    const visible = html({}, background);
    expect(visible).toContain("background-size:65% 80%");
    expect(visible).toContain("opacity:0.4");
    expect(visible).toContain('data-background-image="topo"');
    const hidden = html({}, { ...background, enabled: false });
    expect(hidden).not.toContain('data-slot="background"');
    expect(hidden).toContain("Portrait");
    const layer = html(
      {},
      { ...background, customGradient: { ...background.customGradient, display: false } },
    );
    expect(layer).not.toContain('data-layer="custom-gradient"');
    expect(layer).toContain('data-background-image="topo"');
  });

  it("uses the existing description for project teams and content bylines, respecting visibility", () => {
    for (const [presentation, marker] of [
      [{ descriptionRole: "team", kind: "project" }, /<p[^>]*text-xs[^>]*>Oslo<\/p>/],
      [{ descriptionRole: "author", kind: "content" }, /<footer[^>]*>.*Oslo.*<\/footer>/],
      [{ descriptionRole: "metadata", kind: "content" }, /<footer[^>]*>.*Oslo.*<\/footer>/],
    ] as const) {
      const markup = html({ presentation });
      expect(markup).toMatch(marker);
      expect(markup.match(/Oslo/g)).toHaveLength(1);
      expect(html({ presentation, showDescription: false })).not.toContain("Oslo");
    }
  });

  it("rejects incompatible card options, raw CSS and invalid gradient geometry", () => {
    for (const card of [
      { presentation: { kind: "text", size: "sm" } },
      { presentation: { kind: "content", overlay: "alien" } },
      { accentGradient: "url(private)" },
      { accentSize: -1 },
    ])
      expect(() => section(card)).toThrow();
    for (const field of [{ width: 0 }, { height: -1 }, { opacity: 2 }, { display: "no" }])
      expect(() => section({}, { customGradient: { ...field, type: "linear" } })).toThrow();
  });
});
