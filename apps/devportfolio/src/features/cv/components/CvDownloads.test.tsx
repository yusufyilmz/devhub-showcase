// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { CvDownloads } from "./CvDownloads";

const snapshot = { id: "profile-1", revision: 3 };

describe("CvDownloads", () => {
  afterEach(cleanup);

  it("binds both links to the owner's saved revision", () => {
    render(<CvDownloads dirty={false} lang="en" snapshot={snapshot} />);
    const download = screen.getByRole("link", { name: "Download private PDF" });
    const preview = screen.getByRole("link", { name: "Preview private PDF" });
    expect(download.getAttribute("href")).toBe("/api/cv?profileId=profile-1&revision=3");
    expect(preview.getAttribute("href")).toBe(`${download.getAttribute("href")}&view=1`);
    expect(preview.getAttribute("rel")).toContain("noopener");
  });

  it("asks the owner to save first when there are unsaved changes", () => {
    render(<CvDownloads dirty lang="tr" snapshot={snapshot} />);
    expect(screen.queryAllByRole("link")).toHaveLength(0);
    expect(screen.getByText(/önce değişiklikleri kaydedin/)).toBeTruthy();
  });
});
