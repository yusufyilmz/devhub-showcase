// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { discoverEntries } from "./discover";

describe("entry discovery", () => {
  const original = HTMLElement.prototype.getClientRects;
  beforeEach(() => {
    HTMLElement.prototype.getClientRects = function () {
      return (this.hidden ? [] : [{}]) as unknown as DOMRectList;
    };
  });
  afterEach(() => {
    HTMLElement.prototype.getClientRects = original;
    document.body.innerHTML = "";
  });

  it("keeps authored ids and order, skips hidden sections and headings owned by nested sections", () => {
    document.body.innerHTML =
      '<main><section id="intro"><h1>Introduction</h1><p>Welcome</p></section><section><div><section id="work"><h2>Work</h2></section></div></section><section hidden><h2>Private</h2></section></main><footer><section><h2>Footer</h2></section></footer>';
    expect(discoverEntries()).toEqual([
      { description: "Welcome", id: "intro", title: "Introduction" },
      { description: undefined, id: "work", title: "Work" },
    ]);
  });

  it("never gives two sections the same id when one is added before another", () => {
    document.body.innerHTML = "<main><section><h2>Work</h2></section></main>";
    discoverEntries();
    document
      .querySelector("main")
      ?.insertAdjacentHTML("afterbegin", "<section><h2>Intro</h2></section>");

    const ids = discoverEntries().map((entry) => entry.id);

    expect(new Set(ids).size).toBe(2);
  });

  it("finds whatever the selectors point at", () => {
    document.body.innerHTML =
      '<article><div data-chapter id="one"><h3>One</h3></div><div data-chapter id="two"><h3>Two</h3></div></article>';
    expect(
      discoverEntries({ headingSelector: "h3", selector: "[data-chapter]" }).map(
        (entry) => entry.title,
      ),
    ).toEqual(["One", "Two"]);
  });
});
