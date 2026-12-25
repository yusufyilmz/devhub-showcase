// @vitest-environment jsdom

import { renderToStaticMarkup } from "react-dom/server";

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ToastProvider } from "../../feedback/toast/ToastProvider";
import { useToast } from "../../feedback/toast/toast-context";
import { interfaceThemePresets } from "../../theme/variables";
import { PageLayout, type PageLayoutProps } from "./PageLayout";

/**
 * The layout shows notifications, so it always sits inside their provider. `embed` keeps `html`
 * and `body` out of the test's container.
 */
const mount = ({ children = "Page", ...props }: Partial<PageLayoutProps> = {}) =>
  render(
    <PageLayout embed {...props}>
      {children}
    </PageLayout>,
    { wrapper: ToastProvider },
  );

function SaveButton() {
  const { showSuccess } = useToast();
  return (
    <button onClick={() => showSuccess("Changes saved")} type="button">
      Save
    </button>
  );
}

const effects = {
  background: "[data-page-background]",
  celebration: "canvas",
  navigator: "[data-slot=navigator]",
  pointer: "[data-slot=mouse-circle]",
  progress: "[data-slot=scroll-progress]",
  toTop: "[data-slot=scroll-to-top]",
};

describe("PageLayout", () => {
  beforeEach(() => {
    vi.stubGlobal("matchMedia", () => ({
      addEventListener: () => {},
      matches: false,
      removeEventListener: () => {},
    }));
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("puts the page in the only main, where the skip link lands", () => {
    mount();

    const [main, ...others] = screen.getAllByRole("main");
    expect(others).toEqual([]);
    expect(main?.id).toBe("page-content");
    expect(main?.tabIndex).toBe(-1);
    expect(main?.textContent).toBe("Page");
    expect(screen.getByRole("link", { name: "Skip to content" }).getAttribute("href")).toBe(
      "#page-content",
    );
  });

  it("says the skip link in the page's language", () => {
    mount({ lang: "tr", skipLabel: "İçeriğe geç" });

    expect(screen.getByRole("link", { name: "İçeriğe geç" })).toBeTruthy();
  });

  it("draws the header and footer it is given, outside the main", () => {
    mount();
    expect(screen.queryByRole("banner")).toBeNull();
    expect(screen.queryByRole("contentinfo")).toBeNull();
    cleanup();

    mount({ footer: <footer>Bottom</footer>, header: <header>Top</header> });
    const main = screen.getByRole("main");
    expect(main.contains(screen.getByRole("banner"))).toBe(false);
    expect(main.contains(screen.getByRole("contentinfo"))).toBe(false);
  });

  it("keeps a footer below the first screen, and adds no scroll without one", () => {
    mount({ footer: <footer>Bottom</footer> });
    expect(screen.getByRole("main").classList.contains("min-h-svh")).toBe(true);
    cleanup();

    mount();
    expect(screen.getByRole("main").classList.contains("min-h-svh")).toBe(false);
  });

  it("shows a notification once, until the visitor dismisses it", () => {
    mount({ children: <SaveButton /> });

    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(screen.getAllByText("Changes saved")).toHaveLength(1);

    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(screen.queryByText("Changes saved")).toBeNull();
  });

  it("draws no effect until one is asked for", () => {
    const { container } = mount({ companion: <aside>Companion</aside> });

    for (const [name, selector] of Object.entries(effects))
      expect(container.querySelector(selector), name).toBeNull();
    expect(screen.getByRole("complementary").textContent).toBe("Companion");
  });

  it("draws each effect from its own prop", () => {
    const { container } = mount({
      background: { gradient: "primary" },
      celebration: { burst: 0 },
      navigator: {
        items: [
          { id: "work", title: "Work" },
          { id: "contact", title: "Contact" },
        ],
        label: "On this page",
      },
      pointer: { circle: true },
      scroll: { progress: true, toTop: true },
    });

    for (const [name, selector] of Object.entries(effects))
      expect(container.querySelector(selector), name).not.toBeNull();
    expect(screen.getByRole("navigation", { name: "On this page" })).toBeTruthy();
  });

  it("paints the surface on the backdrop, with or without a background", () => {
    const { container } = mount({ surface: { material: "glass" } });

    expect(container.querySelector(effects.background)?.getAttribute("data-material")).toBe(
      "glass",
    );
  });

  it("offers the next section when the sections are named", () => {
    mount({ scroll: { next: { sectionIds: ["work", "contact"] } } });

    expect(screen.getByRole("button", { name: "Scroll to next section" })).toBeTruthy();
  });

  it("renders the whole document, with its theme values and scripts", () => {
    const html = renderToStaticMarkup(
      <ToastProvider>
        <PageLayout
          attributes={{ "data-theme": "saas" }}
          bootScript="restore()"
          lang="tr"
          structuredData={{ name: "</script>" }}
        >
          Page
        </PageLayout>
      </ToastProvider>,
    );

    expect(html).toContain('<html data-theme="saas" data-mode="light" lang="tr">');
    expect(html).toContain(
      '<body class="bg-background text-foreground"><script>restore()</script>',
    );
    expect(html).toContain('"name":"\\u003c/script>"');
  });

  it("follows the host's colour mode when embedded without one", () => {
    const { container } = mount();

    expect(container.querySelector("[data-mode]")).toBeNull();
  });

  it("writes the whole theme on the document, so server and saved choices read the same way", () => {
    const html = renderToStaticMarkup(
      <ToastProvider>
        <PageLayout
          appearance={{ companion: "orange", font: "serif" }}
          attributes={{ "data-accent": "violet" }}
          brand="cyan"
          theme="ink"
        >
          Page
        </PageLayout>
      </ToastProvider>,
    );
    const root = html.slice(0, html.indexOf(">") + 1);

    for (const attribute of [
      'data-theme="ink"',
      'data-brand="cyan"',
      'data-font="serif"',
      'data-companion="orange"',
      'data-accent="violet"',
      'data-mode="light"',
      `data-radius="${interfaceThemePresets.ink.radius}"`,
      "--companion-accent:var(--clr-orange-600)",
    ])
      expect(root).toContain(attribute);
  });

  it("themes an embedded page from the same props", () => {
    const { container } = mount({ appearance: { font: "serif" }, mode: "dark", theme: "ink" });
    const frame = container.firstElementChild;

    expect(frame?.getAttribute("data-theme")).toBe("ink");
    expect(frame?.getAttribute("data-mode")).toBe("dark");
    expect(frame?.getAttribute("data-font")).toBe("serif");
    expect(frame?.getAttribute("data-spacing")).toBe(interfaceThemePresets.ink.spacing);
    expect(frame?.classList.contains("dark")).toBe(true);
  });
});
