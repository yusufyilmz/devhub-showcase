import { ZodError } from "zod";

import {
  cvLibraryWriteSchema as inputSchema,
  cvLibrarySchema as librarySchema,
} from "@internal/types";
import type { Json } from "@internal/types/supabase";
import { AuthAccessError, requireConfirmedUser } from "@mydevstudio/services/auth";

import { createClient as createServerClient } from "../../db/clients/server";

const maxLibraryBytes = 2_000_000;

export type CvLibraryResult =
  | {
      ok: true;
      revision: number;
      variants: ReturnType<typeof librarySchema.parse>;
    }
  | { ok: false; error: string };

async function session() {
  const client = await createServerClient();
  const user = await requireConfirmedUser(client);
  return { client, user };
}

function failure(error: unknown): CvLibraryResult {
  if (error instanceof ZodError)
    return {
      error: error.issues
        .slice(0, 5)
        .map((issue) => issue.message)
        .join("\n"),
      ok: false,
    };
  if (error instanceof SyntaxError) return { error: "Invalid JSON.", ok: false };
  if (error instanceof AuthAccessError)
    return { error: "Sign in to access your private CV version library.", ok: false };
  return {
    error: "Could not access the CV version library. Check setup or try again.",
    ok: false,
  };
}

async function readCvLibrary() {
  const { client, user } = await session();
  const { data, error } = await client
    .from("portfolio_cv_variants")
    .select("variants,revision")
    .eq("owner_id", user.id)
    .maybeSingle();
  if (error) throw new Error("storage");
  return { revision: data?.revision ?? 0, variants: librarySchema.parse(data?.variants ?? []) };
}

export async function readCvVariant(id: string) {
  const { revision, variants } = await readCvLibrary();
  const variant = variants.find((item) => item.id === id);
  return variant ? { revision, variant } : null;
}

/** Loads the signed-in owner's private CV version library; never reads another owner's rows. */
export async function loadCvLibrary(): Promise<CvLibraryResult> {
  try {
    return { ok: true, ...(await readCvLibrary()) };
  } catch (error) {
    return failure(error);
  }
}

/** Saves the library at `revision + 1`; a stale revision returns a conflict instead of overwriting. */
export async function saveCvLibrary(input: unknown): Promise<CvLibraryResult> {
  try {
    const { client, user } = await session();
    if (new TextEncoder().encode(JSON.stringify(input) ?? "").length > maxLibraryBytes)
      return { error: "CV version library is too large.", ok: false };
    const parsed = inputSchema.parse(input);
    const document = {
      revision: parsed.revision + 1,
      updated_at: new Date().toISOString(),
      variants: parsed.variants as unknown as NonNullable<Json>,
    };
    const result =
      parsed.revision === 0
        ? await client
            .from("portfolio_cv_variants")
            .insert({ ...document, owner_id: user.id })
            .select("variants,revision")
            .single()
        : await client
            .from("portfolio_cv_variants")
            .update(document)
            .eq("owner_id", user.id)
            .eq("revision", parsed.revision)
            .select("variants,revision")
            .maybeSingle();
    const conflict = {
      error: "Another tab changed your variants. Reload the library before saving.",
      ok: false as const,
    };
    if (result.error?.code === "23505") return conflict;
    if (result.error) throw new Error("storage");
    if (!result.data) return conflict;
    return {
      ok: true,
      revision: result.data.revision,
      variants: librarySchema.parse(result.data.variants),
    };
  } catch (error) {
    return failure(error);
  }
}
