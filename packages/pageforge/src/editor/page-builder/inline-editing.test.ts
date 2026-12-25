// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";

import { id, services } from "../../__mocks__/fixtures";
import { markInlineTargets } from "./inline-editing";

const assetUrl = (key: string) => `/images/${key}.png`;

function render(html: string) {
  const section = services();
  section.document.header = { description: "Same", title: "Services" };
  document.body.innerHTML = `<div data-design-item="${section.id}">${html}</div>`;
  return section;
}

describe("markInlineTargets", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("links the innermost element of each text to its field and makes it focusable", () => {
    const section = render(
      `<h2><span>Services</span></h2><div id="node-${id(3)}"><h3>Private dining</h3></div>`,
    );
    const { targets } = markInlineTargets(document.body, [section], assetUrl);

    expect(
      targets.map((item) => [item.element.tagName, item.kind === "text" && item.field.label]),
    ).toEqual([
      ["SPAN", "Heading"],
      ["H3", "Title"],
    ]);
    expect(targets[1]?.element.tabIndex).toBe(0);
    expect(targets[1]?.element.dataset.inlineTarget).toBe("1");
  });

  it("leaves tabs and disclosure buttons alone so they keep working", () => {
    const section = render(
      `<button role="tab">Private dining</button><button aria-expanded="false">Catering</button>`,
    );

    expect(markInlineTargets(document.body, [section], assetUrl).targets).toEqual([]);
  });

  it("removes its attributes when cleared", () => {
    const section = render("<h2>Services</h2>");
    const before = document.body.innerHTML;

    markInlineTargets(document.body, [section], assetUrl).clear();

    expect(document.body.innerHTML).toBe(before);
  });

  it("finds a photo whose address the browser has made absolute", () => {
    const section = render("");
    Object.assign(section.document, { cover: { alt: "", assetId: id(90), enabled: true } });
    const img = document.createElement("img");
    img.setAttribute("src", new URL(assetUrl(id(90)), document.baseURI).href);
    document.body.firstElementChild?.append(img);

    const { targets } = markInlineTargets(document.body, [section], assetUrl);

    expect(targets.map((item) => [item.element.tagName, item.kind])).toEqual([["IMG", "image"]]);
  });

  it("links a photo to its place by the address it loads", () => {
    const section = render(
      `<img src="/images/${id(90)}.png"><div id="node-${id(3)}"><img src="/images/${id(90)}.png"></div>`,
    );
    const photo = { alt: "Room", assetId: id(90) };
    section.document.cover = { ...photo, enabled: true };
    const card = section.document.content[0];
    if (card?.kind !== "group") throw new Error("Expected the services group");
    const service = card.children[0];
    if (service?.kind !== "service") throw new Error("Expected a service");
    service.media = photo;

    const { targets } = markInlineTargets(document.body, [section], assetUrl);

    expect(targets.map((item) => item.kind === "image" && item.image.scope)).toEqual([
      "cover",
      id(3),
    ]);
    expect(targets[0]?.element.tabIndex).toBe(0);
  });
});
