// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { CardProject } from "./CardProject";

afterEach(cleanup);

const images = [
  <span aria-label="One" key="1" role="img" />,
  <span aria-label="Two" key="2" role="img" />,
];

describe("CardProject", () => {
  it("renders the title, description and both links by default", () => {
    render(
      <CardProject
        caseStudyHref="/case"
        description="An editorial collection."
        projectHref="/project"
        title="Field photographs"
      />,
    );
    expect(screen.getByRole("heading", { name: "Field photographs" })).toBeTruthy();
    expect(screen.getByText("An editorial collection.")).toBeTruthy();
    expect(screen.getByRole("link", { name: "Case study" }).getAttribute("href")).toBe("/case");
    expect(screen.getByRole("link", { name: "View project" }).getAttribute("href")).toBe(
      "/project",
    );
  });

  it("hides the team line and links when their show flags are off", () => {
    render(
      <CardProject
        caseStudyHref="/case"
        projectHref="/project"
        showCaseStudy={false}
        showProjectLink={false}
        team="Mina Chen"
        title="Quiet"
      />,
    );
    expect(screen.queryByText("Mina Chen")).toBeNull();
    expect(screen.queryByRole("link")).toBeNull();
  });

  it("shows the team line when showTeam is set", () => {
    render(<CardProject showTeam team="Mina Chen" title="Team" />);
    expect(screen.getByText("Mina Chen")).toBeTruthy();
  });

  it("shows only the first image for a single media, and all of them in a keyboard-reachable carousel", () => {
    const { container, unmount } = render(
      <CardProject images={images} media="single" title="Single" />,
    );
    expect(container.querySelectorAll("[role='img']")).toHaveLength(1);
    unmount();

    render(<CardProject images={images} media="carousel" title="Carousel" />);
    const region = screen.getByRole("region", { name: "Project images" });
    expect(region.getAttribute("tabindex")).toBe("0");
    expect(region.querySelectorAll("[role='img']")).toHaveLength(2);
  });
});
