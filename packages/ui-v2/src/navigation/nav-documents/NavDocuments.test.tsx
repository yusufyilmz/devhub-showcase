// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { NavDocuments } from "./NavDocuments";

describe("NavDocuments", () => {
  afterEach(cleanup);

  it("labels the group Documents by default and links each document", () => {
    render(<NavDocuments items={[{ href: "/docs/brief", name: "Project brief" }]} />);

    expect(screen.getByRole("region", { name: "Documents" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Project brief" }).getAttribute("href")).toBe(
      "/docs/brief",
    );
  });
});
