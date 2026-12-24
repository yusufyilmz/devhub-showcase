// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Footer, FooterPlatform, PageFooter } from "./index";

const owner = {
  email: "hello@avery.example",
  github: "https://github.com/avery-example",
  linkedin: "",
  name: "Avery Quinn",
  website: "https://avery.example",
};

describe("Footer", () => {
  afterEach(cleanup);

  it("exports the page footer with its language slot", () => {
    render(<PageFooter brand="Example" language={<button type="button">Language</button>} />);
    const footer = within(screen.getByRole("contentinfo"));
    expect(footer.getByRole("button", { name: "Language" })).toBeTruthy();
  });

  it("renders a contentinfo landmark with the copyright text", () => {
    render(<Footer copyright="© 2026 Fictional Studio" />);
    const footer = screen.getByRole("contentinfo");
    expect(footer.dataset.viewport).toBe("desktop");
    expect(screen.getByText("© 2026 Fictional Studio")).toBeTruthy();
  });

  it("separates the brand row from the settings row with a decorative divider", () => {
    const { container } = render(
      <Footer
        brand={<span>Brand</span>}
        copyright="© 2026"
        settings={<button type="button">EN</button>}
      />,
    );
    const rule = container.querySelector("hr");
    expect(rule?.getAttribute("aria-hidden")).toBe("true");
    expect(screen.getByRole("button", { name: "EN" })).toBeTruthy();
  });

  it("omits the divider when only one row has content", () => {
    const { container } = render(<Footer copyright="© 2026" />);
    expect(container.querySelector("hr")).toBeNull();
  });

  it("stacks rows on mobile", () => {
    const { container } = render(<Footer brand={<span>Brand</span>} viewport="mobile" />);
    expect((container.firstElementChild as HTMLElement).dataset.viewport).toBe("mobile");
    const row = container.querySelector("footer > div") as HTMLElement;
    expect(row.className).toContain("flex-col");
  });

  it("sits on the page background and orders copyright before settings on desktop only", () => {
    const { container, rerender } = render(
      <Footer copyright="© 2026" settings={<button type="button">Theme</button>} />,
    );
    const footer = screen.getByRole("contentinfo");
    expect(footer.className).not.toContain("border");
    const row = () => container.querySelector("footer > div") as HTMLElement;
    expect(row().firstElementChild?.textContent).toBe("© 2026");
    rerender(
      <Footer
        copyright="© 2026"
        settings={<button type="button">Theme</button>}
        viewport="mobile"
      />,
    );
    expect(row().lastElementChild?.textContent).toBe("© 2026");
  });

  it("uses saved portfolio content, section links and public contact links", () => {
    render(
      <Footer
        createHref="/register"
        explore={[{ href: "#work", label: "Work" }]}
        profile={{
          ...owner,
          footer: {
            description: "Independent designer.",
            links: [
              { href: "https://avery.example/notes", id: "notes", label: "Notes" },
              { href: "javascript:alert(1)", id: "unsafe", label: "Unsafe link" },
              { href: "https://avery.example/empty", id: "empty", label: "  " },
            ],
          },
          websiteFields: { github: false },
        }}
      />,
    );

    expect(screen.getByLabelText("Avery Quinn").textContent).toBe("AQ.");
    expect(screen.getByText("Independent designer.")).toBeTruthy();
    expect(screen.getByText(`© ${new Date().getFullYear()} Avery Quinn`)).toBeTruthy();
    const navigation = within(screen.getByRole("navigation", { name: "Footer navigation" }));
    expect(navigation.getByRole("link", { name: "Work" }).getAttribute("href")).toBe("#work");
    const email = navigation.getByRole("link", { name: owner.email });
    expect(email.getAttribute("href")).toBe(`mailto:${owner.email}`);
    expect(email.getAttribute("target")).toBeNull();
    const notes = navigation.getByRole("link", { name: "Notes" });
    expect(notes.getAttribute("href")).toBe("https://avery.example/notes");
    expect(notes.getAttribute("target")).toBe("_blank");
    expect(notes.getAttribute("rel")).toBe("noopener noreferrer");
    expect(navigation.queryByRole("link", { name: "GitHub" })).toBeNull();
    expect(navigation.queryByRole("link", { name: "Unsafe link" })).toBeNull();
    expect(navigation.getAllByRole("link")).toHaveLength(4);
    expect(screen.getByRole("link", { name: "Create your CV" }).getAttribute("href")).toBe(
      "/register",
    );
  });

  it("uses explicit groups, credit and the localized invitation when provided", () => {
    render(
      <Footer
        credit={<span>Studio credit</span>}
        groups={[
          { links: [], title: "Empty" },
          { links: [{ href: "/plans", label: "Plans" }], title: "Studio" },
        ]}
        labels={{ footer: "Özenle hazırlandı. Sürekli gelişiyor." }}
        navigationLabel="Useful links"
        platform={
          <FooterPlatform
            actionHref="/register"
            actionLabel="Siteni oluştur"
            description="MyStudio ile kendi siteni oluştur."
            homeHref="/tr"
          />
        }
        profile={owner}
      />,
    );

    const navigation = within(screen.getByRole("navigation", { name: "Useful links" }));
    expect(navigation.getByRole("link", { name: "Plans" }).getAttribute("href")).toBe("/plans");
    expect(navigation.queryByText("Empty")).toBeNull();
    expect(navigation.queryByRole("link", { name: owner.email })).toBeNull();
    expect(screen.getByText("Studio credit")).toBeTruthy();
    expect(screen.getByText("Özenle hazırlandı. Sürekli gelişiyor.")).toBeTruthy();
    expect(screen.getByRole("link", { name: "MyStudio" }).getAttribute("href")).toBe("/tr");
    expect(screen.getByRole("link", { name: "Siteni oluştur" }).getAttribute("href")).toBe(
      "/register",
    );
    expect(
      screen.getAllByRole("link").filter((link) => link.getAttribute("href") === "/register"),
    ).toHaveLength(1);
  });

  it("keeps a custom footer element and forwards its attributes", () => {
    render(
      <Footer asChild className="custom-footer" id="custom-footer">
        <aside aria-label="Custom legal">Custom content</aside>
      </Footer>,
    );

    const footer = screen.getByRole("complementary", { name: "Custom legal" });
    expect(footer.id).toBe("custom-footer");
    expect(footer.className).toBe("custom-footer");
    expect(footer.textContent).toBe("Custom content");
  });
});
