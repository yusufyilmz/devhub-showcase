// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { CollectionsView } from "./CollectionsView";

const props = {
  locale: "en" as const,
  pages: [],
  save: vi.fn(),
  saveEntry: vi.fn(),
  siteId: "olive",
};
const entry = {
  body: "Private detail",
  revision: 1,
  slug: "first",
  status: "published" as const,
  summary: "",
  tags: [],
  title: "New title",
};
const collection = {
  entries: [
    entry,
    { ...entry, slug: "gone", status: "withdrawn" as const, title: "Last menu" },
    { ...entry, slug: "draft", status: "draft" as const, title: "Draft title" },
  ],
  kind: "post" as const,
  pageIds: [],
  revision: 1,
  slug: "news",
  title: "News",
};
describe("collection status", () => {
  afterEach(cleanup);
  it("guides creation in an empty site and announces invalid and stale submissions", () => {
    const { rerender } = render(<CollectionsView {...props} collections={[]} result="invalid" />);
    expect(screen.getByText("No collections yet")).toBeTruthy();
    expect(screen.getByRole("alert").textContent).toContain("fields");
    rerender(<CollectionsView {...props} collections={[]} result="stale" />);
    expect(screen.getByRole("alert").textContent).toContain("changed");
  });
  it("separates changed or withdrawn drafts from current entry links", () => {
    render(
      <CollectionsView
        {...props}
        collection={collection}
        collections={[collection]}
        live={{
          entries: [
            { changed: true, slug: "first" },
            { changed: false, slug: "gone" },
          ],
          slug: "news",
        }}
        publicUrl="https://example.com/news"
        result="saved"
        staged
      />,
    );
    expect(screen.getByText("Live · Changes pending")).toBeTruthy();
    expect(screen.getByText("Live · Removal pending")).toBeTruthy();
    expect(screen.getByText("Draft only")).toBeTruthy();
    expect(
      screen.getByRole("link", { name: "Open live entry · New title" }).getAttribute("href"),
    ).toBe("https://example.com/news/first");
    expect(screen.queryByRole("link", { name: /Open live entry · Draft/ })).toBeNull();
    expect(screen.getByRole("status").textContent).toContain("saved");
  });
  it("never promises publication for entries connected only to private pages", () => {
    render(
      <CollectionsView
        {...props}
        collection={collection}
        collections={[collection]}
        staged={false}
      />,
    );
    expect(screen.getByText("Excluded from the next release")).toBeTruthy();
    expect(screen.queryByRole("link", { name: /Open live/ })).toBeNull();
  });
});
