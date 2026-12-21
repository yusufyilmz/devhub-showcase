import { createHash } from "node:crypto";

import { z } from "zod";

import { readOwnedPortfolioTransferSource } from "@internal/lib/services/profile";
import { importPortfolioDraft, portfolioTransferFields } from "@internal/pageforge/portfolio";
import { pageForgeTransferByteLimit, readPageForgeTransfer } from "@internal/pageforge/transfer";
import type { PageForgeTransferDraft } from "@internal/types/page";

import { makePageForgeRendition } from "@/features/pageforge/media/image-rendition";

const modeSchema = z.enum(["published", "draft", "file"]);
const fieldsSchema = z.array(z.enum(portfolioTransferFields)).max(portfolioTransferFields.length);

export class PageForgeSourceUnavailable extends Error {}

async function readOwnedPortfolio(isDraft: boolean) {
  const profile = await readOwnedPortfolioTransferSource(isDraft ? "draft" : "public");
  if (!profile) throw new PageForgeSourceUnavailable();
  return profile;
}

async function getRawFile(form: FormData) {
  const supplied = form.get("file");
  if (supplied instanceof File && supplied.size) {
    if (supplied.size > pageForgeTransferByteLimit) throw new Error("File too large");
    return supplied.text();
  }
  return z.string().max(pageForgeTransferByteLimit).parse(form.get("raw"));
}

export async function reviewPageForgeSource(form: FormData) {
  const mode = modeSchema.parse(form.get("mode"));
  const isDraft = mode === "draft";
  const fields = isDraft ? fieldsSchema.min(1).parse(form.getAll("field")) : [];
  const raw = mode === "file" ? await getRawFile(form) : undefined;
  const source: { draft: PageForgeTransferDraft; warnings: string[] } =
    raw === undefined
      ? {
          draft: importPortfolioDraft(
            await readOwnedPortfolio(isDraft),
            isDraft ? fields : portfolioTransferFields,
          ),
          warnings: [
            "Copies the selected website fields as editable text. Contact details, CV variants, reviews and private projects stay in the original portfolio.",
          ],
        }
      : readPageForgeTransfer(raw);
  // Treat uploaded bundles as untrusted even when they identify as Studio files.
  // Process in sequence to bound native decoder memory on multi-image sites.
  if (source.draft.resources) {
    for (const asset of source.draft.resources.assets) {
      const bytes = Buffer.from(asset.png, "base64");
      if (bytes.toString("base64") !== asset.png) throw new Error("Invalid image encoding");
      asset.png = await makePageForgeRendition(
        new File([bytes], "image.png", { type: "image/png" }),
      );
    }
  }
  const digest = createHash("sha256")
    .update(JSON.stringify([mode, fields, source.draft]))
    .digest("hex");
  return { ...source, digest, fields, mode, raw };
}

export type TransferReview =
  | { error: string }
  | (Awaited<ReturnType<typeof reviewPageForgeSource>> & { requestId: string });
