import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it } from "vitest";

import { profile } from "@shared/config";

import { Footer, FooterPlatform } from "./Footer";

describe("Footer", () => {
  it("keeps the default copy for existing portfolios", () => {
    const markup = renderToStaticMarkup(<Footer profile={profile} />);
    expect(markup).toContain("Thoughtfully built. Always evolving.");
    expect(markup).toContain("Create your CV");
  });

  it("uses saved footer content with a custom brand and respects field visibility", () => {
    const markup = renderToStaticMarkup(
      <Footer
        brand="Personal site"
        platform={<FooterPlatform />}
        profile={{
          ...profile,
          footer: {
            description: "Built by hand.",
            links: [{ href: "https://example.org/notes", id: "notes", label: "Project notes" }],
          },
          websiteFields: { github: false },
        }}
      />,
    );

    expect(markup).toContain("Personal site");
    expect(markup).toContain("Built by hand.");
    expect(markup).toContain('href="https://example.org/notes"');
    expect(markup).toContain('rel="noopener noreferrer"');
    expect(markup).not.toContain(profile.github);
    expect(markup).not.toContain("Create your CV");
  });

  it("lays out user pages as wordmark, Explore, Contact and the MyDevStudio block", () => {
    const markup = renderToStaticMarkup(
      <Footer
        explore={[{ href: "#work", label: "Work" }]}
        platform={<FooterPlatform />}
        profile={{ ...profile, name: "Yusuf Yilmaz" }}
      />,
    );

    expect(markup).toContain('aria-label="Yusuf Yilmaz"');
    expect(markup).toContain("YY");
    expect(markup.indexOf(">Explore<")).toBeLessThan(markup.indexOf(">Contact<"));
    expect(markup).toContain('href="#work"');
    expect(markup).toContain(`href="mailto:${profile.email}"`);
    expect(markup).toContain("Build your own website with MyDevStudio.");
  });

  it("skips empty columns and unsafe owner links", () => {
    const markup = renderToStaticMarkup(
      <Footer
        profile={{
          ...profile,
          email: "",
          footer: { links: [{ href: "javascript:alert(1)", id: "x", label: "Bad" }] },
          github: "",
          linkedin: "",
          website: "",
        }}
      />,
    );

    expect(markup).not.toContain(">Explore<");
    expect(markup).not.toContain(">Contact<");
    expect(markup).not.toContain("javascript:");
  });
});
