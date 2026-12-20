// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { pageForgeSectionDraftSchema } from "@internal/types/page";

import { id } from "../../__mocks__/fixtures";
import { ComposedSection } from "./ComposedSection";

function preview(data: Record<string, unknown>) {
  const section = pageForgeSectionDraftSchema.parse({
    document: {
      content: [{ id: id(2), kind: "text", ...data }],
      kind: "composition",
      schemaVersion: 2,
    },
    id: id(1),
  });
  return render(
    <ComposedSection
      assetUrl={() => ""}
      hrefForPage={() => undefined}
      section={section}
      width="contained"
    />,
  );
}
describe("Opt-in authored formatting", () => {
  afterEach(cleanup);
  const body = "# Open day\n\n- **Print**\n- [Visit](https://example.test/visit)\n\n> Studio hours";
  it("uses headings under the section, lists, emphasis, links and quotes", () => {
    const { container, getByRole } = preview({ body, format: "markdown" });
    expect(getByRole("heading", { level: 3, name: "Open day" })).toBeTruthy();
    expect(container.querySelector("ul li strong")?.textContent).toBe("Print");
    expect(getByRole("link", { name: "Visit" }).getAttribute("href")).toBe(
      "https://example.test/visit",
    );
    expect(container.querySelector("blockquote")?.textContent).toBe("Studio hours");
  });
  it("keeps historical copy and collection text literal", () => {
    const original = preview({ body });
    expect(original.container.textContent).toBe(body);
    expect(original.container.querySelector("a")).toBeNull();
    const bound = preview({
      binding: { collection: "journal", entry: "spring", field: "summary", kind: "post" },
      body,
    });
    expect(bound.container.textContent).toBe(body);
    expect(bound.container.querySelector("a")).toBeNull();
  });
  it("cannot execute arbitrary HTML or bypass the image and link policy", () => {
    const { container } = preview({
      body: '<script>unsafe()</script>\n\n[No](javascript:void) [Hidden](https://a:b@example.test) ![Preview](https://example.test/secret.jpg)\n\n<iframe src="https://example.test"></iframe>',
      format: "markdown",
    });
    expect(container.querySelector("script,img,iframe,a")).toBeNull();
    expect(container.textContent).toContain("No");
    expect(container.textContent).toContain("Preview");
  });
  it("shows deeply nested content as escaped text", () => {
    const body = `${"> ".repeat(20)}Example`;
    expect(preview({ body, format: "markdown" }).container.textContent).toBe(body);
  });
  it("rejects other markup formats", () =>
    expect(() => preview({ body, format: "html" })).toThrow());
});
