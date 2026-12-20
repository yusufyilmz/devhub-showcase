import { execFileSync, spawnSync } from "node:child_process";

import { afterEach, describe, expect, it, vi } from "vitest";

import sharp from "sharp";

import { MotionUnavailableError, makePageForgeMotion } from "./motion-rendition";

const encoders = spawnSync("ffmpeg", ["-hide_banner", "-encoders"], {
  encoding: "utf8",
  timeout: 5000,
});
const available =
  encoders.status === 0 &&
  encoders.stdout.includes("libx264") &&
  spawnSync("ffprobe", ["-version"], { timeout: 5000 }).status === 0;
const still = Buffer.from("R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==", "base64");

function upload(bytes: Buffer, type = "video/mp4") {
  return new File([new Uint8Array(bytes)], "upload.mp4", { type });
}

function fixture(format: "gif" | "mp4" | "mpeg4", source = "testsrc2=s=64x48:r=5:d=1") {
  const args = ["-v", "error", "-f", "lavfi", "-i", source];
  if (format === "gif") args.push("-f", "gif");
  else
    args.push(
      "-f",
      "lavfi",
      "-i",
      "sine=frequency=110:d=1",
      "-c:a",
      "aac",
      "-metadata",
      "comment=Private fixture note",
      "-metadata:s:v:0",
      "title=Unpublished title",
      "-c:v",
      format === "mp4" ? "libx264" : "mpeg4",
      "-threads",
      "1",
      "-movflags",
      "+frag_keyframe+empty_moov+default_base_moof",
      "-f",
      "mp4",
    );
  return execFileSync("ffmpeg", [...args, "pipe:1"], { timeout: 10000 });
}

describe("PageForge motion preparation", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("rejects oversized content, unsupported containers and URLs without calling a decoder", async () => {
    vi.stubEnv("PATH", "/absent-pageforge-tools");
    await expect(makePageForgeMotion(upload(Buffer.alloc(2 * 1024 * 1024 + 1)))).rejects.toThrow(
      "upload limit",
    );
    for (const text of [
      "",
      "https://example.invalid/fixture.mp4",
      "#EXTM3U\nfile:///private",
      "RIFF0000WEBP",
      "GIF89a",
    ]) {
      await expect(makePageForgeMotion(upload(Buffer.from(text)))).rejects.toThrow("animated GIF");
    }
  });

  it("reports missing tools separately without exposing environment or input details", async () => {
    vi.stubEnv("PATH", "/absent-pageforge-tools");
    await expect(makePageForgeMotion(upload(still, "image/gif"))).rejects.toBeInstanceOf(
      MotionUnavailableError,
    );
  });

  describe.runIf(available)("local FFmpeg", () => {
    it.each(["gif", "mp4"] as const)(
      "normalizes %s to a silent H.264 MP4 and bounded PNG poster",
      async (format) => {
        const input = fixture(format);
        const output = await makePageForgeMotion(
          upload(input, format === "gif" ? "image/gif" : "video/mp4"),
        );
        const video = Buffer.from(output.video, "base64");
        const poster = Buffer.from(output.poster, "base64");
        for (const bytes of [video, poster]) {
          expect(bytes.byteLength).toBeLessThanOrEqual(2 * 1024 * 1024);
          expect(bytes.includes("Private fixture note")).toBe(false);
          expect(bytes.includes("Unpublished title")).toBe(false);
        }
        expect(video.equals(input)).toBe(false);
        expect(video.toString("ascii", 4, 8)).toBe("ftyp");
        expect(await sharp(poster).metadata()).toMatchObject({
          format: "png",
          height: 48,
          width: 64,
        });
        const info = JSON.parse(
          execFileSync(
            "ffprobe",
            [
              "-v",
              "error",
              "-protocol_whitelist",
              "pipe",
              "-show_entries",
              "stream=codec_name,codec_type,width,height,pix_fmt:format=duration",
              "-of",
              "json",
              "pipe:0",
            ],
            { encoding: "utf8", input: video, timeout: 5000 },
          ),
        );
        expect(info.streams).toEqual([
          { codec_name: "h264", codec_type: "video", height: 48, pix_fmt: "yuv420p", width: 64 },
        ]);
        expect(Number(info.format.duration)).toBeCloseTo(1, 1);
      },
      20000,
    );

    it("rejects still GIFs, unsupported video codecs, oversized frames, long and damaged inputs", async () => {
      const gif = fixture("gif");
      for (const bytes of [
        still,
        fixture("mpeg4"),
        fixture("gif", "color=red:s=1922x1080:r=2:d=1"),
        fixture("gif", "color=blue:s=16x16:r=2:d=11"),
        fixture("mp4", "color=black:s=32x32:r=2:d=11"),
        gif.subarray(0, 200),
      ]) {
        await expect(makePageForgeMotion(upload(bytes))).rejects.toThrow("animated GIF");
      }
    }, 20000);
  });
});
