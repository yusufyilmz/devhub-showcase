import { createHash } from "node:crypto";

import { z } from "zod";

import { requireConfirmedUser } from "@shared/auth";
import { SupabaseProfileRepository } from "@shared/lib/profile";
import { readPublicProfile } from "@shared/lib/published-profile";
import {
  importPortfolioDraft,
  pageForgeTransferByteLimit,
  portfolioTransferFields,
  readPageForgeTransfer,
} from "@shared/lib/services/pageforge-transfer";
import { createServerClient } from "@shared/lib/supabase";

const modeSchema = z.enum(["published", "draft", "file"]);
const fieldsSchema = z.array(z.enum(portfolioTransferFields)).max(portfolioTransferFields.length);

export class PageForgeSourceUnavailable extends Error {}

async function readOwnedPortfolio(isDraft: boolean) {
  const client = await createServerClient();
  const user = await requireConfirmedUser(client);
  const { data, error } = await client
    .from("portfolio_profiles")
    .select("id")
    .eq("owner_id", user.id)
    .maybeSingle();
  if (error || !data) throw new PageForgeSourceUnavailable();
  const snapshot = isDraft
    ? await new SupabaseProfileRepository(client, data.id).read()
    : await readPublicProfile(data.id);
  if (!snapshot) throw new PageForgeSourceUnavailable();
  return snapshot.profile;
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
  const source =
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
  const digest = createHash("sha256")
    .update(JSON.stringify([mode, fields, source.draft]))
    .digest("hex");
  return { ...source, digest, fields, mode, raw };
}

export type TransferReview =
  | { error: string }
  | (Awaited<ReturnType<typeof reviewPageForgeSource>> & { requestId: string });
