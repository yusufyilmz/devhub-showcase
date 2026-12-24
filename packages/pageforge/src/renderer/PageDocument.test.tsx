import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it } from "vitest";

import {
  type PageForgePageContent,
  type PageForgePageDraft,
  pageForgeLayouts,
} from "@internal/types/page";

import { readPage, serializePage } from "../document/pages";
import { createSectionPreset } from "../document/sections";
import { PageForgePageComposition } from "./PageComposition";
import { PageDocument } from "./PageDocument";

const id = (n: number) => `10000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const props = {
  assetUrl: (key: string) => `/images/${key}`,
  hrefForPage: () => "/preview",
  navigationLabels: { [id(1)]: "Home" },
  pageId: id(1),
  settings: {
    homePageId: id(1),
    navigation: [],
    schemaVersion: 1 as const,
    theme: "light" as const,
    title: "Example",
  },
};
function old(layout: PageForgePageContent["document"]["layout"]): PageForgePageContent {
  return {
    document: {
      layout,
      placements: [
        {
          id: id(2),
          presentation: { surface: "plain", variant: "centered", width: "bleed" },
          region: "hero",
          sectionId: id(3),
          visible: true,
        },
        {
          id: id(4),
          presentation: { surface: "plain", variant: "prose", width: "reading" },
          region: "main",
          sectionId: id(5),
          visible: true,
        },
        {
          id: id(6),
          presentation: { surface: "plain", variant: "prose", width: "reading" },
          region: layout === "split-scroll" ? "aside" : "footer",
          sectionId: id(7),
          visible: false,
        },
      ],
      schemaVersion: 1,
      title: "Welcome",
    },
    sections: [
      { document: { body: "Hidden", kind: "text", schemaVersion: 1 }, id: id(7) },
      { document: { body: "Details", kind: "text", schemaVersion: 1 }, id: id(5) },
      {
        document: {
          heading: "Greeting",
          image: { alt: "Photo", assetId: id(8) },
          kind: "hero",
          schemaVersion: 1,
        },
        id: id(3),
      },
    ],
  };
}
function grouped(): PageForgePageDraft {
  let n = 20;
  const section = createSectionPreset(
    { images: [{ alt: "Kitchen photo", assetId: id(8) }], kind: "mixed" },
    () => id(n++),
  );
  section.document.theme = { mode: "dark" };
  section.document.cover = { alt: "Cover", assetId: id(8), enabled: true };
  const first = old("flow").sections[1];
  if (!first) throw new Error("Missing text");
  return {
    document: {
      groups: [
        {
          id: id(10),
          slots: [
            {
              id: id(11),
              placements: [
                {
                  id: id(12),
                  presentation: { surface: "plain", variant: "composition", width: "contained" },
                  sectionId: section.id,
                  visible: true,
                },
                {
                  id: id(13),
                  presentation: { surface: "plain", variant: "prose", width: "reading" },
                  sectionId: first.id,
                  visible: true,
                },
              ],
            },
          ],
        },
      ],
      schemaVersion: 2,
      title: "Welcome",
    },
    sections: [first, section],
  };
}
describe("PageForge document preview", () => {
  it.each(["page", "row"])("renders an owned %s poster before opt-in playback", (scope) => {
    const content = grouped();
    const target = scope === "page" ? content.document : content.document.groups[0];
    if (!target) throw new Error("Missing row");
    Object.assign(target, {
      backgroundAssetId: id(90),
      backgroundCrop: "cover",
      backgroundMotion: true,
      backgroundOverlay: "strong",
      backgroundPosition: "left",
    });
    const saved = readPage(serializePage(content));
    const render = (ownerPreview: boolean) =>
      renderToStaticMarkup(
        <PageDocument
          {...props}
          assets={[id(8), id(90)]}
          content={saved}
          ownerPreview={ownerPreview}
        />,
      );
    const output = render(false);
    expect(render(true)).toEqual(output);
    expect(output).toContain('data-slot="motion-poster"');
    expect(output).toContain(`/images/${id(90)}`);
    expect(output).not.toContain("<video");
    expect(output).not.toContain("/artwork/motion/");
    expect(output).toContain("Details");
  });
  it("uses one visible hero heading, falling back to the page for a hidden or disabled hero", () => {
    const content = grouped();
    const header = content.sections[1]?.document;
    const placement = content.document.groups[0]?.slots[0]?.placements[0];
    if (header?.kind !== "composition" || !placement) throw new Error("Missing hero");
    header.header = { level: 1, title: "Visit the orchard" };
    const render = (embedded = false) =>
      renderToStaticMarkup(
        <PageDocument {...props} assets={[id(8)]} content={content} embedded={embedded} />,
      );
    expect(render().match(/<h1\b/g)).toHaveLength(1);
    expect(render()).toMatch(/<h1[^>]*>Welcome<\/h1>/);
    content.document.heading = "hero";
    expect(render().match(/<h1\b/g)).toHaveLength(1);
    expect(render()).toMatch(/<h1[^>]*>Visit the orchard<\/h1>/);
    expect(render(true)).not.toContain("<h1");
    header.header.enabled = false;
    expect(render()).toMatch(/<h1[^>]*>Welcome<\/h1>/);
    header.header.enabled = true;
    placement.visibility = { phone: false };
    expect(render()).toMatch(/<h1[^>]*>Welcome<\/h1>/);
    placement.visible = false;
    expect(render()).not.toContain("Visit the orchard");
  });
  it("promotes a legacy hero within a grouped page and keeps later headings subordinate", () => {
    const content = grouped();
    const hero = old("flow").sections[2];
    const slot = content.document.groups[0]?.slots[0];
    const other = content.sections[1]?.document;
    if (!hero || !slot || other?.kind !== "composition") throw new Error("Missing fixture");
    content.document.heading = "hero";
    other.header = { level: 1, title: "The harvest" };
    content.sections.push(hero);
    slot.placements.unshift({
      id: id(89),
      presentation: { surface: "plain", variant: "centered", width: "reading" },
      sectionId: hero.id,
      visible: true,
    });
    const html = renderToStaticMarkup(
      <PageDocument {...props} assets={[id(8)]} content={content} />,
    );
    expect(html.match(/<h1\b/g)).toHaveLength(1);
    expect(html).toMatch(/<h1[^>]*>Greeting<\/h1>/);
    expect(html).toMatch(/<h2[^>]*>The harvest<\/h2>/);
  });
  it.each([
    ["half", "50cqh"],
    ["full", "100cqh"],
  ] as const)(
    "keeps %s height a minimum and separates full width artwork from reading width after save",
    (minHeight, height) => {
      const content = grouped();
      const row = content.document.groups[0];
      const placement = row?.slots[0]?.placements[0];
      if (!row || !placement) throw new Error("Missing placement");
      content.document.header = "compact";
      row.minHeight = minHeight;
      row.surface = "gradient";
      row.backgroundAssetId = id(8);
      row.width = "bleed";
      row.gap = "tight";
      placement.presentation.width = "reading";
      placement.presentation.padding = "none";
      const saved = readPage(serializePage(content));
      const render = (ownerPreview: boolean) =>
        renderToStaticMarkup(
          <PageDocument {...props} assets={[id(8)]} content={saved} ownerPreview={ownerPreview} />,
        );
      const html = render(false);
      expect(render(true)).toEqual(html);
      expect(html).toContain(`min-height:${height}`);
      expect(html).toMatch(/background-image:linear-gradient\([^;]+transparent\)\), url\(/);
      expect(html).toContain(`/images/${id(8)}`);
      expect(html).toMatch(
        /data-layout="reading"[^>]*style="padding:0"|style="padding:0[^"]*"[^>]*data-layout="reading"/,
      );
      expect(html).toContain('data-page-header="compact"');
      expect(html).not.toMatch(/<main[^>]*max-w-6xl/);
    },
  );
  it("rejects invalid inquiry recipients and never turns a preview into a submitting form", () => {
    const content = grouped();
    const section = content.sections[1]?.document;
    if (section?.kind !== "composition") throw new Error("Missing section");
    const inquiry = { recipient: "owner@example.test" };
    section.content = [{ body: "Request a quote", id: id(71), inquiry, kind: "text" }];
    const saved = readPage(serializePage(content));
    const html = renderToStaticMarkup(
      <PageDocument {...props} assets={[id(8)]} content={saved} ownerPreview />,
    );
    expect(html).toContain('type="email"');
    expect(html).not.toMatch(/<form\b|mailto:|owner@example.test/);
    inquiry.recipient = "hello@example.com?cc=unapproved@example.com";
    expect(() => serializePage(content)).toThrow();
  });
  it.each(["accordion", "tabs", "carousel"] as const)(
    "renders saved FAQ %s without changing the question data",
    (layout) => {
      const content = grouped();
      const section = content.sections[1]?.document;
      if (section?.kind !== "composition") throw new Error("Missing section");
      section.content = [
        {
          id: id(80),
          items: [
            {
              answer: "From seven",
              id: id(81),
              links: [
                { destination: { anchor: "hours", type: "anchor" }, id: id(83), label: "Hours" },
              ],
              media: { alt: "Dining table", assetId: id(8) },
              question: "When is dinner?",
            },
            { answer: "On the terrace", id: id(82), question: "Any outdoor tables?" },
          ],
          kind: "faq",
          layout,
        },
      ];
      const saved = serializePage(content);
      const html = renderToStaticMarkup(
        <PageDocument {...props} assets={[id(8)]} content={readPage(saved)} />,
      );
      expect(html).toContain(`data-renderer="${layout}"`);
      expect(html.indexOf("When is dinner?")).toBeLessThan(html.indexOf("Any outdoor tables?"));
      expect(html).toContain("From seven");
      expect(html).toContain('href="#hours"');
      expect(html).toContain('alt="Dining table"');
      expect(serializePage(content)).toBe(saved);
    },
  );
  it.each([
    ["masonry", 'data-renderer="masonry"'],
    ["cards", 'data-renderer="cards"'],
    ["grid", 'data-layout="grid"'],
    ["featured", 'data-layout="mosaic"'],
    ["carousel", 'data-layout="carousel"'],
  ] as const)("keeps ordered gallery entries in the saved %s layout", (layout, marker) => {
    const content = grouped();
    const section = content.sections[1]?.document;
    if (section?.kind !== "composition") throw new Error("Missing section");
    section.content = [
      {
        id: id(80),
        images: [
          { alt: "Plate", assetId: id(8), caption: "First course", id: id(81) },
          { alt: "Cake", assetId: id(9), caption: "Dessert", id: id(82) },
        ],
        kind: "gallery",
        layout,
      },
    ];
    const saved = serializePage(content);
    const html = renderToStaticMarkup(
      <PageDocument {...props} assets={[id(8), id(9)]} content={readPage(saved)} />,
    );
    expect(html).toContain(marker);
    expect(html).toContain('alt="Plate"');
    expect(html).toContain('alt="Cake"');
    expect(html).toContain("First course");
    expect(html.indexOf("First course")).toBeLessThan(html.indexOf("Dessert"));
    expect(serializePage(content)).toBe(saved);
  });
  it("honours placement and nested visibility in responsive hosts and fixed previews", () => {
    const content = grouped();
    const [main, legacy] = content.document.groups[0]?.slots[0]?.placements ?? [];
    const section = content.sections[1]?.document;
    if (!main || !legacy || section?.kind !== "composition") throw new Error("Missing section");
    main.visibility = { phone: false };
    legacy.visibility = { desktop: false, phone: false };
    section.content = [
      {
        children: [{ body: "Nested", id: id(71), kind: "text", visibility: { desktop: false } }],
        id: id(70),
        kind: "group",
        layout: "stack",
        visibility: { tablet: false },
      },
    ];
    const render = (device?: "desktop" | "phone" | "tablet") =>
      renderToStaticMarkup(
        <PageDocument {...props} assets={[id(8)]} content={content} device={device} />,
      );
    const html = render();
    expect(html).toContain("max-md:hidden");
    expect(html).toContain("md:max-lg:hidden");
    expect(html).toContain("lg:hidden");
    expect(render("phone")).not.toMatch(/Nested|Details|Cover|data-page-width/);
    expect(() =>
      renderToStaticMarkup(
        <PageDocument {...props} assets={[]} content={content} device="phone" />,
      ),
    ).toThrow(/Ineligible/);
    expect(render("tablet")).toContain("Details");
    expect(render("tablet")).not.toContain("Nested");
    expect(render("desktop")).not.toMatch(/Nested|Details|max-md:hidden/);
  });
  it("uses saved dimensions without exposing editor controls or reserving hidden rows", () => {
    const content = grouped();
    const section = content.sections[1]?.document;
    const row = content.document.groups[0];
    if (section?.kind !== "composition" || !row) throw new Error("Missing section");
    row.minHeight = 540;
    section.content = [
      {
        children: [
          { body: "First", id: id(71), kind: "text", minHeight: 182 },
          { body: "Second", id: id(72), kind: "text" },
        ],
        id: id(70),
        kind: "group",
        layout: "grid",
        leftPercent: 60,
      },
    ];
    const render = () =>
      renderToStaticMarkup(
        <PageDocument {...props} assets={[id(8)]} content={readPage(serializePage(content))} />,
      );
    const html = render();
    expect(html).toContain("min-height:540px");
    expect(html).toContain("min-height:182px");
    expect(html).toContain("minmax(0,60fr) minmax(0,40fr)");
    expect(html).not.toMatch(/data-resize|data-actions|data-design-item/);
    for (const slot of row.slots) for (const item of slot.placements) item.visible = false;
    expect(render()).not.toContain("min-height:540px");
  });
  it("inherits site defaults on original pages and retains narrower overrides", () => {
    const settings = {
      ...props.settings,
      appearance: { brand: "copper", font: "mono", spacing: "compact" } as const,
    };
    const render = (content: PageForgePageDraft | PageForgePageContent) =>
      renderToStaticMarkup(
        <PageDocument {...props} assets={[id(8)]} content={content} settings={settings} />,
      );
    expect(render(old("flow"))).toContain('data-brand="copper"');
    const page = grouped();
    page.document.theme = { brand: "emerald" };
    const section = page.sections[1]?.document;
    if (section?.kind !== "composition") throw new Error("Missing section");
    section.theme = { font: "serif" };
    const html = render(page);
    expect(html).toMatch(/data-brand="emerald"[^>]*data-font="mono"/);
    expect(html).toMatch(/data-brand="emerald"[^>]*data-font="serif"[^>]*data-spacing="compact"/);
    page.document.theme = undefined;
    expect(render(page)).toMatch(/data-brand="copper"[^>]*data-font="serif"/);
  });
  it("shows a readable fallback for missing sources even with blank authored body text", () => {
    const content = grouped();
    const doc = content.sections[1]?.document;
    if (doc?.kind !== "composition") throw new Error("Missing section");
    const binding = {
      collection: "journal",
      entry: "summer",
      field: "summary",
      kind: "post",
    } as const;
    doc.content = [
      { binding, id: id(78), kind: "card", title: "Plans" },
      { binding, body: "   ", id: id(79), kind: "text" },
      { body: "", id: id(80), kind: "text" },
    ];
    for (const [language, message] of [
      ["en", "Content unavailable."],
      ["tr", "İçerik kullanılamıyor."],
    ] as const) {
      const html = renderToStaticMarkup(
        <PageDocument
          {...props}
          assets={[id(8)]}
          content={content}
          settings={{ ...props.settings, language }}
        />,
      );
      expect(html.split(message)).toHaveLength(3);
    }
  });
  it("inherits site defaults and resolves a visible field from an eligible entry only", () => {
    const content = grouped();
    const section = content.sections[1]?.document;
    const slot = content.document.groups[0]?.slots[0];
    if (section?.kind !== "composition" || !slot) throw new Error("Missing section");
    slot.theme = { font: "serif" };
    section.content = [
      {
        children: [
          {
            binding: { collection: "journal", entry: "summer", field: "summary", kind: "post" },
            body: "Fallback article",
            id: id(71),
            kind: "text",
            theme: { brand: "copper" },
          },
        ],
        id: id(70),
        kind: "group",
        layout: "grid",
        visibility: { phone: false },
      },
    ];
    const journal = {
      entries: [{ slug: "summer", summary: "Saturday lunch", tags: [], title: "New" }],
      kind: "post" as const,
      page: 1,
      slug: "journal",
      tags: [],
      title: "News",
      total: 1,
    };
    const render = (device: "phone" | "desktop", collections = [journal]) =>
      renderToStaticMarkup(
        <PageDocument
          {...props}
          assets={[id(8)]}
          collections={collections}
          content={content}
          device={device}
          siteTheme={{ brand: "blue" }}
        />,
      );
    const html = render("desktop");
    expect(html).toContain("Saturday lunch");
    expect(html).toMatch(/data-brand="blue".*data-font="serif".*data-brand="copper"/s);
    expect(render("desktop", [])).toContain("Fallback article");
    expect(render("phone")).not.toMatch(/Saturday lunch|Fallback article/);
  });
  it.each(pageForgeLayouts)(
    "preserves the original %s markup and identities through serialization",
    (layout) => {
      const content = old(layout);
      const baseline = renderToStaticMarkup(
        <PageForgePageComposition {...props} content={content} />,
      );
      const saved = readPage(serializePage(content));
      expect(saved).toEqual(content);
      const actual = renderToStaticMarkup(
        <PageDocument {...props} assets={[id(8)]} content={saved} />,
      );
      expect(actual).toEqual(baseline);
      expect(
        renderToStaticMarkup(
          <PageDocument {...props} assets={[id(8)]} content={saved} ownerPreview />,
        ),
      ).toEqual(actual);
      expect(actual).not.toContain("Hidden");
      if (layout === "split-scroll") expect(actual).not.toContain("<aside");
      if (layout === "cover") expect(actual).toContain("place-content-center");
      if (layout === "gallery") expect(actual).toContain("grid-cols-2");
    },
  );
  it("renders mixed content and scoped media in placement order after a reload", () => {
    const content = readPage(serializePage(grouped()));
    const html = renderToStaticMarkup(
      <PageDocument {...props} assets={[id(8)]} content={content} />,
    );
    expect(
      renderToStaticMarkup(
        <PageDocument {...props} assets={[id(8)]} content={content} ownerPreview />,
      ),
    ).toEqual(html);
    expect(html).toMatch(
      /In the kitchen.*Cover.*A look inside.*Kitchen photo.*Enquire.*Come and visit us.*Details/s,
    );
    expect(html).toContain('data-mode="dark"');
    expect(html).toContain(`/images/${id(8)}`);
  });
  it("keeps the editor accessible when an image has been revoked", () => {
    const html = renderToStaticMarkup(
      <PageDocument {...props} assets={[]} content={grouped()} ownerPreview />,
    );
    expect(html).toContain("Unavailable image or link");
    expect(html).not.toContain("/images/");
  });
  it("refuses a grouped draft when a referenced asset is unavailable", () => {
    expect(() =>
      renderToStaticMarkup(<PageDocument {...props} assets={[]} content={grouped()} />),
    ).toThrow(/Ineligible/);
  });
});
