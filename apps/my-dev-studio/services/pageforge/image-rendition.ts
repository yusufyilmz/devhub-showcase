import sharp from "sharp";

export const pageForgeImageLimit = 2 * 1024 * 1024;
const pixelLimit = 16_000_000;
const maxDimension = 4096;

/** Decode supported raster inputs and emit a bounded PNG without source metadata. */
export async function makePageForgeRendition(file: File) {
  if (file.size < 1 || file.size > pageForgeImageLimit)
    throw new Error("Image exceeds upload limit");
  const image = sharp(Buffer.from(await file.arrayBuffer()), {
    failOn: "warning",
    limitInputPixels: pixelLimit,
  });
  const info = await image.metadata();
  if (
    !info.width ||
    !info.height ||
    info.width > maxDimension ||
    info.height > maxDimension ||
    (info.pages ?? 1) > 1 ||
    !["jpeg", "png", "webp"].includes(info.format)
  ) {
    throw new Error("Use a still PNG, JPEG or WebP up to 4096 pixels per side");
  }
  const rendition = await image
    .rotate()
    .resize({ fit: "inside", height: 1200, width: 1200, withoutEnlargement: true })
    .png({ compressionLevel: 9, palette: true })
    .toBuffer();
  if (rendition.byteLength > pageForgeImageLimit) throw new Error("Image exceeds rendition limit");
  return rendition.toString("base64");
}

export function pageForgeImageResponse(encoded: string | null) {
  const headers = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
  return encoded
    ? new Response(new Uint8Array(Buffer.from(encoded, "base64")), {
        headers: { ...headers, "Content-Type": "image/png" },
      })
    : new Response(null, { headers, status: 404 });
}
