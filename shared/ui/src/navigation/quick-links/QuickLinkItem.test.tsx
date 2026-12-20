// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { QuickLinkItem } from "./QuickLinkItem";

describe("QuickLinkItem", () => {
  afterEach(cleanup);

  it("links the title and removes a disabled item from the link set", () => {
    const { unmount } = render(
      <QuickLinkItem description="Drafts and published" href="/sites" title="All sites" />,
    );
    expect(screen.getByRole("link", { name: /All sites/ }).getAttribute("href")).toBe("/sites");
    unmount();

    render(<QuickLinkItem disabled href="/billing" title="Billing" />);
    const item = screen.getByText("Billing").closest("a");
    expect(item?.hasAttribute("href")).toBe(false);
    expect(item?.getAttribute("aria-disabled")).toBe("true");
  });
});
