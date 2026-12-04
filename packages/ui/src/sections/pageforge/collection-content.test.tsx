import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it } from "vitest";

import { PageForgeCollectionList } from "./collection-content";

describe("PageForge collection layout", () => {
  it("uses the chosen layout while retaining each released entry URL", () => {
    const render = (layout: "flow" | "gallery" | "split-scroll") =>
      renderToStaticMarkup(
        <PageForgeCollectionList
          collection={{
            entries: [{ slug: "chair", summary: "A sample chair", tags: [], title: "Chair" }],
            kind: "product",
            page: 1,
            slug: "shop",
            tags: [],
            title: "Shop",
            total: 1,
          }}
          href={(path) => `https://studio.example/olive/${path}`}
          layout={layout}
        />,
      );
    expect(render("flow")).toContain('data-collection-layout="cards"');
    expect(render("gallery")).toContain('data-collection-layout="gallery"');
    expect(render("split-scroll")).toContain('data-collection-layout="list"');
    expect(render("gallery")).toContain('href="https://studio.example/olive/shop/chair"');
  });
});
