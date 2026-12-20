import { describe, expect, it } from "vitest";

import { renderPage } from "./visual-report";

const read = (path: string) => (path.endsWith(".png") ? "AAAA" : null);

const report = (status: string, names: string[]) => ({
  suites: [
    {
      specs: [
        {
          tests: [
            {
              projectName: "visual-desktop",
              results: [
                { attachments: [] },
                { attachments: names.map((name) => ({ name, path: `/r/${name}` })) },
              ],
              status,
            },
          ],
          title: "home <page>",
        },
      ],
      title: "pages.spec.ts",
    },
  ],
});

describe("renderPage", () => {
  it("shows expected, actual and diff of a failed screenshot", () => {
    const html = renderPage(
      report("unexpected", ["home-expected.png", "home-actual.png", "home-diff.png"]),
      [],
      read,
    );

    expect(html).toContain("1 screenshot(s) differ");
    expect(html).toContain("home &lt;page&gt;");
    for (const label of ["Expected", "Actual", "Difference"]) expect(html).toContain(label);
    expect(html).toContain("data:image/png;base64,AAAA");
  });

  it("shows the baselines when nothing differs", () => {
    const html = renderPage(
      report("expected", []),
      [{ name: "visual-desktop/home.png", path: "/b/home.png" }],
      read,
    );

    expect(html).toContain("No differences");
    expect(html).toContain("visual-desktop/home.png");
  });

  it("says when there is no report", () => {
    expect(renderPage(null, [], read)).toContain("No report was produced");
  });

  it("keeps the screenshots of a failed attempt when the retry passes", () => {
    const flaky = report("flaky", ["home-expected.png", "home-actual.png", "home-diff.png"]);
    flaky.suites[0]?.specs[0]?.tests[0]?.results.reverse();

    const html = renderPage(flaky, [], read);

    expect(html).toContain("data:image/png;base64,AAAA");
    expect(html).not.toContain("No screenshots");
  });
});
