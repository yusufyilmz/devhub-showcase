const headers = {
  "Cache-Control": "private, no-store",
  "X-Content-Type-Options": "nosniff",
};

function selectRange(value: string, length: number) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(value);
  if (!match || (!match[1] && !match[2])) return null;
  const start = match[1] ? Number(match[1]) : Math.max(0, length - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), length - 1) : length - 1;
  return start <= end && start < length ? { end, start } : null;
}

/** Return one range for native video playback. Authorization applies to every request. */
export function motionResponse(encoded: string | null, range: string | null) {
  if (!encoded) return new Response(null, { headers, status: 404 });
  const data = new Uint8Array(Buffer.from(encoded, "base64"));
  const total = data.length;
  const selection = range === null ? { end: total - 1, start: 0 } : selectRange(range, total);
  if (!selection)
    return new Response(null, {
      headers: { ...headers, "Content-Range": `bytes */${total}` },
      status: 416,
    });
  const { start, end } = selection;
  return new Response(data.subarray(start, end + 1), {
    headers: {
      ...headers,
      "Accept-Ranges": "bytes",
      "Content-Length": String(end - start + 1),
      "Content-Type": "video/mp4",
      ...(range ? { "Content-Range": `bytes ${start}-${end}/${total}` } : {}),
    },
    status: range ? 206 : 200,
  });
}
