// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SiteImages } from "./SiteImages";

const assetsUrl = "/api/studio/sites/example/assets";
const props = { assets: [], assetsUrl, setApproval: vi.fn(async () => {}) };
const clip = { bytes: 42, id: "cover", label: "Olive branches", motion: true };
function chooseMotion() {
  fireEvent.click(screen.getByRole("radio", { name: "Video or GIF" }));
  fireEvent.change(screen.getByRole("textbox"), { target: { value: "Waves" } });
  return screen.getByLabelText<HTMLInputElement>(/Video or GIF file/);
}

describe("Site media", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("uses exactly one file field and drops the old selection on switching formats", () => {
    render(<SiteImages {...props} />);
    const image = screen.getByLabelText<HTMLInputElement>(/Image file/);
    expect(image.name).toBe("image");
    expect(image.accept).toBe("image/png,image/jpeg,image/webp");
    const file = chooseMotion();
    expect(file.name).toBe("motion");
    expect(file.accept).toBe("video/mp4,image/gif");
    expect(screen.queryByLabelText(/Image file/)).toBeNull();
    fireEvent.click(screen.getByRole("radio", { name: "Image" }));
    expect(screen.queryByLabelText(/Video or GIF file/)).toBeNull();
    expect(screen.getByRole("button", { name: "Upload image" })).toBeTruthy();
  });

  it("preserves the file and request on a conversion failure, but allocates a new ID when it changes", async () => {
    const upload = vi.fn(async (_url: string, _init: RequestInit) =>
      Response.json({ result: "unavailable" }, { status: 422 }),
    );
    vi.stubGlobal("fetch", upload);
    render(<SiteImages {...props} />);
    const file = chooseMotion();
    const gif = new File(["sample"], "waves.gif", { type: "image/gif" });
    fireEvent.change(file, { target: { files: [gif] } });
    const form = file.form!;
    fireEvent.submit(form);
    expect(screen.getByRole("status").textContent).toContain("Processing");
    expect((await screen.findByRole("alert")).textContent).toContain("unavailable");
    expect(file.files?.[0]).toBe(gif);
    fireEvent.submit(form);
    await screen.findByRole("alert");
    fireEvent.change(file, {
      target: { files: [new File(["other"], "waves.mp4", { type: "video/mp4" })] },
    });
    fireEvent.submit(form);
    await screen.findByRole("alert");
    expect(upload).toHaveBeenCalledTimes(3);
    const requests = upload.mock.calls.map(([url, init]) => {
      expect(url).toBe(assetsUrl);
      expect(init.method).toBe("POST");
      const data = init.body as FormData;
      expect(data.get("label")).toBe("Waves");
      expect(data.has("image")).toBe(false);
      expect(data.has("motion")).toBe(true);
      return data.get("requestId");
    });
    expect(requests[0]).toMatch(/^[a-f0-9-]{36}$/);
    expect(requests[1]).toBe(requests[0]);
    expect(requests[2]).not.toBe(requests[0]);
  });

  it("rejects oversized uploads without starting conversion", async () => {
    const upload = vi.fn();
    vi.stubGlobal("fetch", upload);
    render(<SiteImages {...props} />);
    const file = chooseMotion();
    const oversized = new File([new Uint8Array(2 * 1024 * 1024 + 1)], "long.mp4", {
      type: "video/mp4",
    });
    fireEvent.change(file, { target: { files: [oversized] } });
    fireEvent.submit(file.form!);
    expect((await screen.findByRole("alert")).textContent).toContain("2 MiB");
    expect(upload).not.toHaveBeenCalled();
  });

  it.each(["invalid", "unavailable"])(
    "shows %s conversion errors while older media remain reviewable",
    (result) => {
      render(<SiteImages {...props} assets={[{ ...clip, status: "pending" }]} result={result} />);
      expect(screen.getByRole("alert").textContent).toContain("Upload didn’t finish");
      expect(screen.getByRole("link", { name: "Inspect poster" }).getAttribute("href")).toBe(
        `${assetsUrl}/cover`,
      );
      expect(screen.getByRole("button", { name: "Try upload again" })).toBeTruthy();
    },
  );

  it("keeps the poster until playback, and approves or revokes the pair with one action", async () => {
    const setApproval = vi.fn(async () => {});
    const { container, rerender } = render(
      <SiteImages {...props} assets={[{ ...clip, status: "pending" }]} setApproval={setApproval} />,
    );
    const player = container.querySelector("video")!;
    expect(player.getAttribute("poster")).toBe(`${assetsUrl}/cover`);
    expect(player.getAttribute("src")).toBe(`${assetsUrl}/cover?motion=1`);
    expect(player.preload).toBe("none");
    expect(player.autoplay).toBe(false);
    expect(player.muted).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Approve video and poster" }));
    await waitFor(() =>
      expect(setApproval).toHaveBeenCalledWith("cover", true, expect.any(FormData)),
    );
    rerender(
      <SiteImages
        {...props}
        assets={[{ ...clip, status: "approved" }]}
        setApproval={setApproval}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Revoke approval" }));
    await waitFor(() =>
      expect(setApproval).toHaveBeenCalledWith("cover", false, expect.any(FormData)),
    );
    rerender(
      <SiteImages {...props} assets={[{ ...clip, status: "revoked" }]} setApproval={setApproval} />,
    );
    expect(container.querySelector("video, a")).toBeNull();
  });
});
