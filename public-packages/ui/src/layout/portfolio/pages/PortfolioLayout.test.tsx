import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it } from "vitest";

import { EngineerLayout, PortfolioLayout } from "./index";

const profile = {
  email: "alex@example.test",
  github: "",
  linkedin: "",
  location: "Barcelona",
  name: "Alex Morgan",
  phone: "",
  summary: "I design software for libraries.",
  title: "Designer",
  website: "",
};
const labels = {
  contactHeading: "Get in touch",
  conversation: "Start a conversation",
  downloadCv: "Read my CV",
  exploreWork: "Browse work",
  footerNavigation: "Footer links",
  menu: "Open menu",
  pauseBackground: "Pause",
  playBackground: "Play",
  sections: "Sections",
  skip: "Skip",
  website: "Website",
};

describe("Portfolio layouts", () => {
  it("uses the supplied routes and renders the selected sections and owner link", () => {
    const html = renderToStaticMarkup(
      <PortfolioLayout
        cvHref="/custom/cv"
        homeHref="/custom"
        labels={labels}
        links={[{ href: "#work", label: "Work" }]}
        profile={profile}
      >
        <h2 id="work">Selected work</h2>
      </PortfolioLayout>,
    );
    expect(html).toContain('href="/custom/cv"');
    expect(html).toContain('href="/custom"');
    expect(html).toContain('href="#work"');
    expect(html).toContain('aria-label="AM · Alex Morgan"');
    expect(html).toContain('href="#main-content"');
    expect(html).toContain("Selected work");
    expect(html).toContain('aria-label="Footer links"');
  });

  it("renders the engineer summary, owner control and section slots without app providers", () => {
    const html = renderToStaticMarkup(
      <EngineerLayout
        featured
        labels={labels}
        links={[]}
        ownerLink={<a href="/owner">Edit profile</a>}
        profile={profile}
        summary={<h1>Profile summary</h1>}
      >
        <h2>Career highlights</h2>
      </EngineerLayout>,
    );
    expect(html).toContain('data-featured="true"');
    expect(html).toContain("Edit profile");
    expect(html).toContain("Profile summary");
    expect(html).toContain("Career highlights");
  });
});
