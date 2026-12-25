// @vitest-environment jsdom

import { RouterContext } from "next/dist/shared/lib/router-context.shared-runtime";
import type { NextRouter } from "next/router";

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { User } from "lucide-react";

import { Link } from "./index";

describe("Link", () => {
  afterEach(cleanup);

  it("uses the Next.js router and forwards navigation options for an internal route", () => {
    const replace = vi.fn();
    const router = { replace } as unknown as NextRouter;
    render(
      <RouterContext.Provider value={router}>
        <Link href="/studio?tab=pages" prefetch={false} replace scroll={false}>
          Studio pages
        </Link>
      </RouterContext.Provider>,
    );

    fireEvent.click(screen.getByRole("link", { name: "Studio pages" }));
    expect(replace).toHaveBeenCalledWith("/studio?tab=pages", { scroll: false });
  });

  it.each([
    "https://example.com",
    "//example.com",
    "mailto:hello@example.com",
    "tel:+1555010100",
    "#details",
  ])("keeps %s as a native anchor", (href) => {
    const push = vi.fn();
    const router = { push } as unknown as NextRouter;
    render(
      <RouterContext.Provider value={router}>
        <Link href={href} prefetch={false}>
          Open
        </Link>
      </RouterContext.Provider>,
    );

    const link = screen.getByRole("link", { name: "Open" });
    expect(link.getAttribute("href")).toBe(href);
    expect(link.hasAttribute("prefetch")).toBe(false);
    // Cancel the browser's default navigation after checking whether Next.js intercepted it.
    let intercepted = false;
    document.addEventListener(
      "click",
      (event) => {
        intercepted = event.defaultPrevented;
        event.preventDefault();
      },
      { once: true },
    );
    fireEvent.click(link);
    expect(intercepted).toBe(false);
    expect(push).not.toHaveBeenCalled();
  });

  it("shows a decorative icon before the label without changing the accessible name", () => {
    render(
      <Link href="/account" icon={User}>
        Account
      </Link>,
    );
    const icon = screen.getByRole("link", { name: "Account" }).firstElementChild;
    expect(icon?.tagName).toBe("svg");
    expect(icon?.getAttribute("aria-hidden")).toBe("true");
  });

  it("preserves native download and link attributes", () => {
    render(
      <Link aria-label="Download sample" download="sample.pdf" href="/files/sample.pdf">
        Download
      </Link>,
    );
    const link = screen.getByRole("link", { name: "Download sample" });
    expect(link.getAttribute("download")).toBe("sample.pdf");
    expect(link.getAttribute("href")).toBe("/files/sample.pdf");
  });

  it("preserves caller rel tokens and adds protections for links opened in a new tab", () => {
    render(
      <Link href="https://example.com" rel="nofollow noopener" showExternalIcon target="_blank">
        Documentation
      </Link>,
    );
    const link = screen.getByRole("link", { name: "Documentation" });
    expect(link.getAttribute("rel")?.split(" ")).toEqual(["nofollow", "noopener", "noreferrer"]);
    expect(link.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
  });
});
