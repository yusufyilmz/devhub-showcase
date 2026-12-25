import { execFile } from "node:child_process";

import { pageForgeImageLimit } from "./image-rendition";

const maxSeconds = 10;
const maxPixels = 1920 * 1080;
const maxFrames = 1000;
const invalid = "Use an animated GIF or H.264 MP4 up to 10 seconds and 1920 × 1080 pixels";

export class MotionUnavailableError extends Error {
  constructor() {
    super("Motion conversion is unavailable");
    this.name = "MotionUnavailableError";
  }
}

// Never interpolate an uploaded filename, forward private environment variables
// or propagate process errors containing media metadata.
function run(tool: "ffprobe" | "ffmpeg", args: string[], bytes: Buffer) {
  return new Promise<Buffer>((resolve, reject) => {
    const child = execFile(
      tool,
      args,
      {
        encoding: "buffer",
        env: { LC_ALL: "C", NODE_ENV: process.env.NODE_ENV, PATH: process.env.PATH },
        killSignal: "SIGKILL",
        maxBuffer: tool === "ffprobe" ? 256 * 1024 : pageForgeImageLimit,
        timeout: 10000,
      },
      (error, stdout, stderr) => {
        if (error) {
          const missing =
            error.code === "ENOENT" ||
            error.code === "EACCES" ||
            /unknown encoder|encoder .* not found|error selecting an encoder/i.test(
              stderr.toString(),
            );
          reject(missing ? new MotionUnavailableError() : new Error(invalid));
        } else if (!stdout.length) reject(new Error(invalid));
        else resolve(stdout);
      },
    );
    // The decoder may close stdin early on malformed data or after frame one.
    child.stdin?.on("error", () => {}).end(bytes);
  });
}

function formatOf(bytes: Buffer) {
  if (
    bytes.length >= 14 &&
    /^GIF8[79]a$/.test(bytes.toString("latin1", 0, 6)) &&
    bytes.at(-1) === 0x3b
  )
    return "gif";
  if (
    bytes.length >= 16 &&
    bytes.toString("latin1", 4, 8) === "ftyp" &&
    /^(isom|iso[2-9]|mp4[12]|avc1|dash|M4V |MSNV|cmfc|cmfs)$/.test(bytes.toString("latin1", 8, 12))
  )
    return "mov";
  throw new Error(invalid);
}

function input(format: "gif" | "mov", seek: boolean) {
  // The cache wrapper only makes this bounded stdin seekable for MP4s with
  // trailing metadata. No file, network or external data-reference protocols.
  const source = seek ? "cache:pipe:0" : "pipe:0";
  const decoder =
    format === "gif"
      ? ["-ignore_loop", "1", "-codec_whitelist", "gif"]
      : [
          "-enable_drefs",
          "0",
          "-use_absolute_path",
          "0",
          "-ignore_chapters",
          "1",
          "-codec_whitelist",
          "h264,aac,mp3,opus,ac3,eac3,alac",
        ];
  return [
    "-v",
    "error",
    "-threads",
    "1",
    "-max_alloc",
    "33554432",
    "-max_pixels",
    String(maxPixels),
    "-max_streams",
    "8",
    "-protocol_whitelist",
    seek ? "cache,pipe" : "pipe",
    "-err_detect",
    "explode",
    "-f",
    format,
    ...decoder,
    ...(seek ? ["-read_ahead_limit", String(pageForgeImageLimit)] : []),
    "-i",
    source,
  ];
}

type Frame = {
  width: number;
  height: number;
  best_effort_timestamp_time: string;
  duration_time?: string;
  pkt_duration_time?: string;
};

function checkFrames(frames: Frame[]) {
  if (frames.length < 2 || frames.length > maxFrames) throw new Error(invalid);
  let first = 0;
  let prior = Number.NEGATIVE_INFINITY;
  for (const [index, frame] of frames.entries()) {
    const start = Number(frame.best_effort_timestamp_time);
    const length = Number(frame.duration_time ?? frame.pkt_duration_time);
    if (index === 0) first = start;
    if (
      !Number.isFinite(start) ||
      start < prior ||
      !(length > 0) ||
      start + length - first > maxSeconds + 0.000001 ||
      !(frame.width > 0 && frame.height > 0 && frame.width * frame.height <= maxPixels) ||
      Math.max(frame.width, frame.height) > 1920 ||
      Math.min(frame.width, frame.height) > 1080
    )
      throw new Error(invalid);
    prior = start;
  }
}

async function probe(bytes: Buffer, options: string[], format: "gif" | "mov") {
  const data = await run(
    "ffprobe",
    [
      "-select_streams",
      "v",
      "-show_entries",
      "stream=codec_name,duration:stream_disposition=attached_pic:frame=width,height,best_effort_timestamp_time,duration_time,pkt_duration_time",
      "-of",
      "json",
      ...options,
    ],
    bytes,
  );
  const { streams, frames } = JSON.parse(data.toString());
  if (streams?.length !== 1 || !Array.isArray(frames)) throw new Error(invalid);
  const [stream] = streams;
  if (
    stream.codec_name !== (format === "gif" ? "gif" : "h264") ||
    stream.disposition?.attached_pic ||
    Number(stream.duration) > maxSeconds
  )
    throw new Error(invalid);
  checkFrames(frames);
}

const encode = ["-nostdin", "-xerror", "-timelimit", "9", "-filter_threads", "1"];
const strip = [
  "-map",
  "0:v:0",
  "-map_metadata",
  "-1",
  "-map_metadata:s:v",
  "-1",
  "-map_chapters",
  "-1",
  "-an",
  "-sn",
  "-dn",
  "-threads",
  "1",
  "-flags:v",
  "+bitexact",
  "-fflags",
  "+bitexact",
];
const scale = (max: number) =>
  `scale='min(iw,${max})':'min(ih,${max})':force_original_aspect_ratio=decrease:force_divisible_by=2,setsar=1,sidedata=mode=delete`;

/** Re-encode even valid H.264 uploads. The poster comes from the sanitized clip. */
export async function makePageForgeMotion(file: File): Promise<{ poster: string; video: string }> {
  if (!file.size) throw new Error(invalid);
  if (file.size > pageForgeImageLimit) throw new Error("Motion exceeds upload limit");
  const bytes = Buffer.from(await file.arrayBuffer());
  if (bytes.length !== file.size) throw new Error(invalid);
  const format = formatOf(bytes);
  const options = input(format, format === "mov");
  await probe(bytes, options, format);
  const video = await run(
    "ffmpeg",
    [
      ...encode,
      ...options,
      ...strip,
      "-t",
      String(maxSeconds),
      "-vf",
      `setpts=PTS-STARTPTS,fps=30:round=up,pad=ceil(iw/2)*2:ceil(ih/2)*2,${scale(960)}`,
      "-c:v",
      "libx264",
      "-preset",
      "veryfast",
      "-crf",
      "24",
      "-maxrate",
      "1200k",
      "-bufsize",
      "1200k",
      "-pix_fmt",
      "yuv420p",
      "-bf",
      "0",
      "-bsf:v",
      "filter_units=remove_types=6",
      "-movflags",
      "+frag_keyframe+empty_moov+default_base_moof",
      "-f",
      "mp4",
      "pipe:1",
    ],
    bytes,
  );
  const poster = await run(
    "ffmpeg",
    [
      ...encode,
      ...input("mov", false),
      ...strip,
      "-frames:v",
      "1",
      "-vf",
      scale(800),
      "-c:v",
      "png",
      "-pix_fmt",
      "rgb24",
      "-f",
      "image2pipe",
      "pipe:1",
    ],
    video,
  );
  return { poster: poster.toString("base64"), video: video.toString("base64") };
}
