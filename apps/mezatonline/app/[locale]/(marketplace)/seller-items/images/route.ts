import { createHash } from "node:crypto";

import {
  readCatalogItem,
  uploadCatalogImage,
} from "@shared/mezatonline-lib/repositories/catalog-items";
import { isCatalogItemId, maxImageBytes } from "@shared/mezatonline-lib/services/catalog-draft";

import { readVerifiedSession } from "@/app/auth/session";

function imageType(bytes: Buffer) {
  if (bytes.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return "image/jpeg";
  if (bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])))
    return "image/png";
  if (bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP")
    return "image/webp";
  return undefined;
}

export async function POST(request: Request) {
  if (
    request.headers.get("sec-fetch-site") !== "same-origin" &&
    request.headers.get("origin") !== new URL(request.url).origin
  ) {
    return new Response(null, { status: 403 });
  }
  const session = await readVerifiedSession();
  if (!session) return new Response(null, { status: 401 });
  if (Number(request.headers.get("content-length")) > maxImageBytes + 65_536)
    return new Response(null, { status: 413 });

  const form = await request.formData().catch(() => null);
  const file = form?.get("photo");
  const itemId = form?.get("itemId");
  if (!(file instanceof File) || !isCatalogItemId(itemId))
    return new Response(null, { status: 400 });
  if (file.size > maxImageBytes) return new Response(null, { status: 413 });

  const { client, userId } = session;
  const { data } = await readCatalogItem(client, userId, itemId);
  if (!data) return new Response(null, { status: 404 });
  if (
    data.inventory_visibility === "archived" ||
    (data.status !== "draft" && data.status !== "changes_requested")
  )
    return new Response(null, { status: 409 });

  const payload = await file.arrayBuffer();
  const bytes = Buffer.from(payload);
  const mime = imageType(bytes);
  if (!mime) return new Response(null, { status: 415 });
  const name = `${createHash("sha256").update(bytes).digest("hex")}.${mime.slice(6)}`;
  const saved = await uploadCatalogImage(client, `${userId}/${itemId}/${name}`, payload, mime);
  return new Response(null, { status: saved ? 204 : 500 });
}
