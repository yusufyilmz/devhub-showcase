// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Section } from "./Section";

describe("Section", () => {
  afterEach(cleanup);

  it("renders a labelled section landmark with contained layout by default", () => {
    render(
      <Section aria-labelledby="work-heading">
        <h2 id="work-heading">Work</h2>
        <p>Case studies</p>
      </Section>,
    );
    const section = screen.getByRole("region", { name: "Work" });
    expect(section.tagName).toBe("SECTION");
    expect(section.dataset.layout).toBe("contained");
  });

  it("lets a section template own its spacing and display without a second frame", () => {
    render(
      <Section aria-label="Projects" className="grid gap-md" layout="custom">
        <p>Project list</p>
      </Section>,
    );
    const section = screen.getByRole("region", { name: "Projects" });
    expect(section.className).toBe("grid gap-md");
    expect(section.firstElementChild?.textContent).toBe("Project list");
  });

  it("renders header before content and footer after it", () => {
    render(
      <Section
        footer={<footer>Footer</footer>}
        header={<h2 id="work-heading">Work</h2>}
        layout="reading"
      >
        <p>Body</p>
      </Section>,
    );
    const order = Array.from(document.querySelector("section")?.children ?? []).map(
      (child) => child.textContent,
    );
    expect(order).toEqual(["Work", "Body", "Footer"]);
    expect(document.querySelector("section")?.dataset.layout).toBe("reading");
  });

  it("hides the background layer from assistive technology", () => {
    const { container } = render(<Section background={<span>Glow</span>}>Body</Section>);
    const layer = container.querySelector("[aria-hidden='true']");
    expect(layer?.textContent).toBe("Glow");
  });

  it("places the accessible Cover after the header and before the body", () => {
    render(
      <Section
        aria-label="Services"
        background={<span>Glow</span>}
        cover={<figure aria-label="Selected work">Cover</figure>}
        footer={<footer>Footer</footer>}
        header={<h2>Services</h2>}
      >
        <p>Body</p>
      </Section>,
    );

    const section = screen.getByRole("region", { name: "Services" });
    expect(Array.from(section.children, (child) => child.textContent)).toEqual([
      "Glow",
      "Services",
      "Cover",
      "Body",
      "Footer",
    ]);
    expect(
      screen.getByRole("figure", { name: "Selected work" }).closest("[aria-hidden]"),
    ).toBeNull();
  });

  it("sizes a landing section to the page width with its own gutters", () => {
    render(<Section aria-label="Work" layout="landing" />);
    const section = screen.getByRole("region", { name: "Work" });
    expect(section.dataset.layout).toBe("landing");
    expect(section.className).toContain("var(--landing-width,1200px)");
  });

  it("gives a landing section bottom padding that a caller can replace", () => {
    render(
      <>
        <Section aria-label="Default" layout="landing" />
        <Section aria-label="Custom" className="py-[90px]" layout="landing" />
      </>,
    );
    expect(screen.getByRole("region", { name: "Default" }).classList).toContain("pb-[5rem]");
    const custom = screen.getByRole("region", { name: "Custom" }).classList;
    expect(custom).toContain("py-[90px]");
    expect(custom).not.toContain("pb-[5rem]");
  });
});
