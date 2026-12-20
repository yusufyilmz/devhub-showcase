import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it } from "vitest";

import { ListContent, type ListData } from "./ListContent";

const section: ListData = {
  body: "Pick a plan",
  items: [
    { body: "One\nTwo", meta: "€0", title: "Free", url: "https://example.com/free" },
    {
      highlight: true,
      icon: "instagram",
      meta: "€9",
      title: "Pro",
      url: "https://example.com/pro",
    },
  ],
};

describe("List content", () => {
  it("renders pricing with a highlighted plan, included lines and sign-up links", () => {
    const markup = renderToStaticMarkup(<ListContent section={section} variant="pricing" />);
    expect(markup).toContain("Most popular");
    expect(markup).toContain("Two");
    expect(markup).toContain('href="https://example.com/pro"');
  });

  it("displays localized pricing labels from the host", () => {
    const markup = renderToStaticMarkup(
      <ListContent
        section={{ ...section, labels: { choose: "Başla", popular: "En popüler" } }}
        variant="pricing"
      />,
    );
    expect(markup).toContain("En popüler");
  });

  it("renders link-in-bio buttons with the platform name and an icon", () => {
    const markup = renderToStaticMarkup(<ListContent section={section} variant="links" />);
    expect(markup).toContain('href="https://example.com/free"');
    expect(markup).toContain(">Pro<");
    expect(markup).toContain("<svg");
  });

  it("uses shared steps with the authored headings, links, metadata and icons", () => {
    const markup = renderToStaticMarkup(<ListContent section={section} variant="steps" />);
    expect(markup).toContain('<ol data-slot="steps"');
    expect(markup).toContain("<h3");
    expect(markup).toContain('href="https://example.com/free"');
    expect(markup).toContain("€9");
    expect(markup).toContain("One\nTwo");
    expect(markup).toContain("<svg");
    expect(markup).toContain(">1</span>");
  });

  it("uses the shared avatar and name initials for testimonial authors", () => {
    const markup = renderToStaticMarkup(
      <ListContent section={{ items: [{ title: "Ada Byron Lovelace" }] }} variant="testimonials" />,
    );
    expect(markup).toContain('data-slot="avatar"');
    expect(markup).toContain(">AL</span>");
  });

  it("renders stats as a description list", () => {
    expect(renderToStaticMarkup(<ListContent section={section} variant="stats" />)).toContain(
      "<dl",
    );
  });

  it("renders nothing for an empty list", () => {
    const markup = renderToStaticMarkup(
      <ListContent section={{ ...section, body: undefined, items: [] }} variant="faq" />,
    );
    expect(markup).toBe("");
  });
});
