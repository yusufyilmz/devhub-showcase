// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Button } from "./Button";
import { buttonVariants } from "./styles";

describe("Button", () => {
  afterEach(cleanup);

  it("keeps a plain anchor free of layers and motion attributes", () => {
    render(<Button href="/home">Home</Button>);
    const link = screen.getByRole("link");
    expect(link.innerHTML).toBe("Home");
    expect(link.hasAttribute("data-motion")).toBe(false);
    expect(link.hasAttribute("data-appearance")).toBe(false);
  });

  it("gives a decorated router link its original destination and button layers", () => {
    const href = { pathname: "/home", query: { page: 2 } };
    const RouterLink = vi.fn(({ href: destination, ...props }: { href: typeof href }) => (
      <a href={destination.pathname} {...props} />
    ));
    render(
      <Button appearance="aurora" href={href} linkAs={RouterLink} motion="sweep" variant="default">
        Home
      </Button>,
    );
    expect(RouterLink.mock.calls[0]?.[0].href).toBe(href);
    const link = screen.getByRole("link");
    expect(link.querySelector('span[aria-hidden="true"]')).toBeTruthy();
    expect(link.className).toContain(buttonVariants.motionClass.sweep);
    expect(link.textContent).toBe("Home");
  });

  it("renders a native button with type=button by default", () => {
    render(<Button>Save</Button>);
    const button = screen.getByRole("button", { name: "Save" });
    expect(button.tagName).toBe("BUTTON");
    expect(button.getAttribute("type")).toBe("button");
    expect(button.getAttribute("data-variant")).toBe("primary");
    expect(button.getAttribute("data-size")).toBe("md");
  });

  it("uses the press motion class only when enabled and not loading", () => {
    const { rerender } = render(<Button>Save</Button>);
    expect(screen.getByRole("button").classList.contains("motion-press")).toBe(true);

    rerender(<Button disabled>Save</Button>);
    expect(screen.getByRole("button").classList.contains("motion-press")).toBe(false);

    rerender(<Button loading>Save</Button>);
    expect(screen.getByRole("button").classList.contains("motion-press")).toBe(false);
  });

  it("keeps its label in place and shows a spinner while loading", () => {
    render(
      <Button loading loadingLabel="Saving">
        Save
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Saving" });
    expect(button.getAttribute("aria-busy")).toBe("true");
    expect(button.hasAttribute("disabled")).toBe(true);
    expect(screen.getByText("Save")).toBeTruthy();
    expect(screen.getByRole("status")).toBeTruthy();
  });

  it("does not fire clicks while loading", () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Save
      </Button>,
    );
    screen.getByRole("button").click();
    expect(onClick).not.toHaveBeenCalled();
  });

  it("drops the decorative press class when unstyled", () => {
    render(<Button unstyled>Raw</Button>);
    const button = screen.getByRole("button");
    expect(button.classList.contains("motion-press")).toBe(false);
    expect(button.getAttribute("data-variant")).toBeNull();
  });

  it("exposes variant and size as data attributes", () => {
    render(
      <Button size="sm" variant="outline">
        Save
      </Button>,
    );
    const button = screen.getByRole("button");
    expect(button.getAttribute("data-variant")).toBe("outline");
    expect(button.getAttribute("data-size")).toBe("sm");
  });

  it("supports the compact icon-control dimensions and accessible loading state", () => {
    const { rerender } = render(
      <Button
        aria-label="Save changes"
        presentation="icon"
        size="xs"
        type="submit"
        variant="outline"
      >
        <span aria-hidden="true">+</span>
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Save changes" });
    expect(button.getAttribute("type")).toBe("submit");
    expect(button.className).toContain("size-6");
    expect(button.className).toContain("rounded-md");
    expect(button.className).toContain("border-border ");

    rerender(
      <Button
        aria-label="Save changes"
        loading
        loadingLabel="Saving"
        presentation="icon"
        type="submit"
      >
        <span aria-hidden="true">+</span>
      </Button>,
    );
    expect(button.getAttribute("aria-busy")).toBe("true");
    expect(button.hasAttribute("disabled")).toBe(true);
    expect(screen.getByRole("status", { name: "Saving" })).toBeTruthy();
  });

  it("supports appearance and icons on the default button", () => {
    render(
      <Button appearance="glass" startIcon={<span aria-hidden="true">+</span>}>
        Create project
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Create project" });
    expect(button.getAttribute("data-slot")).toBe("button");
    expect(button.getAttribute("data-appearance")).toBe("glass");
    expect(button.className).toContain("min-h-[46px]");
    expect(button.textContent).toBe("+Create project");
  });

  it("uses a native anchor for expressive navigation, including a new-tab destination", () => {
    render(
      <Button
        href="/studio/sites"
        rel="noopener"
        startIcon={<span aria-hidden="true">↗</span>}
        target="_blank"
        variant="outline"
      >
        Open site
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Open site" });
    expect(link.getAttribute("href")).toBe("/studio/sites");
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noopener");
    expect(link.getAttribute("data-variant")).toBe("outline");
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("applies the landing size to links as well as buttons", () => {
    render(
      <Button href="/start" size="landing">
        Start
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Start" });
    expect(link.dataset.size).toBe("landing");
    expect(link.className).toContain("min-h-[48px]");
    expect(link.className).toContain("text-background");
  });
});
