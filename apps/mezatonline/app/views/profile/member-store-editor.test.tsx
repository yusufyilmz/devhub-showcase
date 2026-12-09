import { createElement, type ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it, vi } from "vitest";

import type { MemberStoreDesign } from "@shared/mezatonline-lib/repositories/profiles";
import { JSDOM } from "jsdom";

import { getMessages } from "@mezatonline/i18n";

import { MemberStoreEditor } from "./member-store-editor";

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => createElement("img", props),
}));

vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: { children: ReactElement | string; href: string }) =>
    createElement("a", { ...props, href }, children),
}));

const messages = getMessages("en");

const draft = {
  accent: "indigo",
  appearance: "dark",
  avatarUrl: "https://images.example/avatar.jpg",
  bio: "Collector",
  coverUrl: "https://images.example/cover.jpg",
  gallery: ["https://images.example/one.jpg", "http://images.example/bad.jpg"],
  layout: "grid",
} satisfies MemberStoreDesign;

const published = {
  ...draft,
  appearance: "light",
  bio: "Public biography",
  gallery: ["https://images.example/one.jpg"],
} satisfies MemberStoreDesign;

function dom(
  overrides: Partial<{
    isPublic: boolean;
    published: MemberStoreDesign | null;
  }> = {},
) {
  return new JSDOM(
    renderToStaticMarkup(
      <MemberStoreEditor
        action={async () => {}}
        design={draft}
        isPublic={overrides.isPublic ?? true}
        items={[
          {
            auctionSlug: null,
            category: "collectibles",
            description: "A gilt clock.",
            id: "item-clock",
            title: "Public collection",
          },
        ]}
        locale="en"
        messages={messages}
        published={overrides.published === undefined ? published : overrides.published}
        username="pilot_seller"
      />,
    ),
  ).window.document;
}

describe("storefront appearance editor", () => {
  it("groups identity, media and layout beside the visitor storefront", () => {
    const document = dom();
    const legends = [...document.querySelectorAll("legend")].map((node) => node.textContent);
    expect(legends).toEqual(["Identity", "Cover and media", "Accent and layout"]);
    const preview = document.querySelector("[data-store-preview]");
    expect(preview?.getAttribute("data-store-appearance")).toBe("dark");
    expect(preview?.querySelector("img")?.getAttribute("src")).toBe(
      "https://images.example/cover.jpg",
    );
    expect(preview?.querySelector("img")?.className).toContain("aspect-[2/1]");
    expect(preview?.innerHTML).not.toContain("http://images.example/bad.jpg");
    expect(preview?.innerHTML).toContain('href="/en/pilot_seller/items/item-clock"');
    expect(preview?.innerHTML).toContain("sm:grid-cols-2");
    expect(document.body.textContent).toContain("Visitors still see the published storefront.");
    expect(document.querySelector("a[href='/en/pilot_seller']")?.textContent).toContain(
      "My storefront",
    );
    expect(document.querySelector("button[value='publish']")?.className).toContain("min-h-11");
  });

  it("says the storefront is unpublished when visitors cannot see it", () => {
    const document = dom({ isPublic: false, published: null });
    expect(document.body.textContent).toContain(
      "Not published. Visitors cannot see this storefront.",
    );
    expect(document.querySelector("button[value='unpublish']")).toBeNull();
  });
});
