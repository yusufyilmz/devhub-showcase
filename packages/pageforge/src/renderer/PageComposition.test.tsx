import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it } from "vitest";

import * as composition from "./PageComposition";

const home = "10000000-0000-4000-8000-000000000001";
const about = "10000000-0000-4000-8000-000000000002";

describe("PageForge page composition", () => {
  it("renders a shared accessible shell with a visible action and hides draft-only placements", () => {
    expect("PageForgePageComposition" in composition).toBe(true);
    const markup = renderToStaticMarkup(
      <composition.PageForgePageComposition
        content={{
          document: {
            layout: "split-scroll",
            placements: [
              {
                id: home,
                presentation: { surface: "plain", variant: "button", width: "contained" },
                region: "main",
                sectionId: home,
                visible: true,
              },
              {
                id: about,
                presentation: { surface: "card", variant: "prose", width: "reading" },
                region: "aside",
                sectionId: about,
                visible: false,
              },
            ],
            schemaVersion: 1,
            title: "Home",
          },
          sections: [
            {
              document: {
                destination: { pageId: about, type: "page" },
                kind: "cta",
                label: "Meet the team",
                schemaVersion: 1,
              },
              id: home,
            },
            { document: { body: "Private draft text", kind: "text", schemaVersion: 1 }, id: about },
          ],
        }}
        hrefForPage={(id) => (id === home ? "/s/demo" : "/s/demo/about")}
        navigationLabels={{ [home]: "Home", [about]: "About" }}
        pageId={home}
        settings={{
          footer: "Contact us",
          homePageId: home,
          navigation: [home, about],
          schemaVersion: 1,
          theme: "dark",
          title: "Demo studio",
        }}
      />,
    );
    expect(markup).toContain("Skip to content");
    expect(markup).toContain('aria-current="page"');
    expect(markup).toContain('data-mode="dark"');
    expect(markup).toContain("<h1");
    expect(markup).toContain('href="/s/demo/about"');
    expect(markup).toContain("Meet the team");
    const footer = markup.slice(markup.indexOf("<footer"));
    expect(footer).toContain("Contact us");
    expect(footer).toContain('aria-label="Footer navigation"');
    expect(footer).toContain('href="/s/demo/about"');
    expect(markup).not.toContain("Private draft text");
    expect(markup).not.toContain("<aside");
  });

  it("renders only gallery images that resolve for the current page", () => {
    const markup = renderToStaticMarkup(
      <composition.PageForgePageComposition
        assetUrl={(id) => (id === home ? "/media/approved" : undefined)}
        content={{
          document: {
            layout: "flow",
            placements: [
              {
                id: home,
                presentation: { surface: "plain", variant: "masonry", width: "contained" },
                region: "main",
                sectionId: home,
                visible: true,
              },
            ],
            schemaVersion: 1,
            title: "Gallery",
          },
          sections: [
            {
              document: {
                images: [
                  { alt: "Approved photo", assetId: home },
                  { alt: "Private photo", assetId: about },
                ],
                kind: "gallery",
                schemaVersion: 1,
              },
              id: home,
            },
          ],
        }}
        hrefForPage={() => undefined}
        navigationLabels={{}}
        pageId={home}
        settings={{
          homePageId: home,
          navigation: [],
          schemaVersion: 1,
          theme: "light",
          title: "Demo studio",
        }}
      />,
    );
    expect(markup).toContain('src="/media/approved"');
    expect(markup).not.toContain("Private photo");
  });

  it("preserves localized labels when mapping lists and galleries to presentation data", () => {
    const props = { hrefForPage: () => undefined, language: "tr-TR" };
    const placement = { id: home, region: "main", sectionId: home, visible: true } as const;
    const markup = renderToStaticMarkup(
      <>
        <composition.PageForgeSectionView
          {...props}
          placement={{
            ...placement,
            presentation: { surface: "plain", variant: "pricing", width: "contained" },
          }}
          section={{
            items: [{ highlight: true, title: "Pro", url: "https://example.com/pro" }],
            kind: "list",
            schemaVersion: 1,
          }}
        />
        <composition.PageForgeSectionView
          {...props}
          mediaPlaceholders
          placement={{
            ...placement,
            presentation: { surface: "plain", variant: "grid", width: "contained" },
          }}
          section={{ images: [], kind: "gallery", schemaVersion: 1 }}
        />
      </>,
    );
    expect(markup).toContain("En popüler");
    expect(markup).toContain("Başla");
    expect(markup).toContain("Fotoğrafları sayfa düzenleyicisinden ekleyin");
  });

  it("renders dietary labels and distinguishes zero from missing prices", () => {
    const markup = renderToStaticMarkup(
      <composition.PageForgeSectionView
        hrefForPage={() => undefined}
        language="en"
        placement={{
          id: home,
          presentation: { surface: "plain", variant: "prose", width: "contained" },
          region: "main",
          sectionId: home,
          visible: true,
        }}
        section={{
          body: "",
          kind: "text",
          menu: {
            categories: [
              {
                items: [{ dietary: "Vegan", name: "Olives", price: 0 }, { name: "Market fish" }],
                name: "Specials",
              },
            ],
            currency: "EUR",
          },
          schemaVersion: 1,
        }}
      />,
    );
    expect(markup).toContain("€0.00");
    expect(markup).toContain("Vegan");
    expect(markup).toContain("Ask for price");
  });
});
