// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import type { PageForgeAsset, PageForgePageDraft } from "@internal/types/page";

import { id } from "../../__mocks__/fixtures";
import { PageDesign } from "./RowDesign";

const asset = { bytes: 400, id: id(1), label: "Waves", motion: true, status: "approved" } as const;

function show(status: PageForgeAsset["status"], motion = true) {
  const document: PageForgePageDraft["document"] = {
    backgroundAssetId: asset.id,
    backgroundMotion: motion,
    groups: [],
    schemaVersion: 2,
    title: "Welcome",
  };
  render(<PageDesign assets={[{ ...asset, status }]} change={() => {}} document={document} />);
}

describe("Background motion controls", () => {
  afterEach(cleanup);
  it("offers a paired poster, treatment and framing for approved motion", () => {
    show("approved");
    for (const name of ["Page background", "Playback", "Crop", "Focal point", "Overlay"]) {
      expect(screen.getByRole("combobox", { name })).toBeTruthy();
    }
  });
  it("keeps poster-only mode available without exposing playback on a pending asset", () => {
    show("pending", false);
    expect(screen.queryByRole("combobox", { name: "Playback" })).toBeNull();
    expect(screen.getByText(/Approve this video/)).toBeTruthy();
  });
});
