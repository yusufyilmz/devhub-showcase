import { ZodError, z } from "zod";

import { type SectionLibraryResult, savedSectionTemplateSchema } from "@internal/types";
import type { Json } from "@internal/types/supabase";
import { AuthAccessError, requireConfirmedUser } from "@mydevstudio/services/auth";

import { createClient as createServerClient } from "../../../db/clients/server";

const maxLibraryBytes = 800_000;
const librarySchema = z
  .array(savedSectionTemplateSchema)
  .max(5)
  .refine(
    (items) => new Set(items.map(({ id }) => id)).size === items.length,
    "Each template needs a unique ID",
  );
const inputSchema = z
  .object({ revision: z.number().int().min(0), templates: librarySchema })
  .strict();

async function session() {
  const client = await createServerClient();
  const user = await requireConfirmedUser(client);
  return { client, user };
}

function failure(error: unknown): SectionLibraryResult {
  if (error instanceof ZodError)
    return {
      error: error.issues
        .slice(0, 5)
        .map((issue) => issue.message)
        .join("\n"),
      ok: false,
    };
  if (error instanceof AuthAccessError)
    return { error: "Sign in to access your private template library.", ok: false };
  return {
    error: "Could not access the template library. Check setup or try again.",
    ok: false,
  };
}

/** Loads the signed-in owner's private template library; never reads another owner's rows. */
export async function loadSectionLibrary(): Promise<SectionLibraryResult> {
  try {
    const { client, user } = await session();
    const { data, error } = await client
      .from("portfolio_section_templates")
      .select("templates,revision")
      .eq("owner_id", user.id)
      .maybeSingle();
    if (error) throw new Error("storage");
    return {
      ok: true,
      revision: data?.revision ?? 0,
      templates: librarySchema.parse(data?.templates ?? []),
    };
  } catch (error) {
    return failure(error);
  }
}

/** Saves the library at `revision + 1`; a stale revision returns a conflict instead of overwriting. */
export async function saveSectionLibrary(input: unknown): Promise<SectionLibraryResult> {
  try {
    const { client, user } = await session();
    if (new TextEncoder().encode(JSON.stringify(input) ?? "").length > maxLibraryBytes)
      return { error: "Template library is too large.", ok: false };
    const parsed = inputSchema.parse(input);
    const document = {
      revision: parsed.revision + 1,
      templates: parsed.templates as unknown as NonNullable<Json>,
      updated_at: new Date().toISOString(),
    };
    const result =
      parsed.revision === 0
        ? await client
            .from("portfolio_section_templates")
            .insert({ ...document, owner_id: user.id })
            .select("templates,revision")
            .single()
        : await client
            .from("portfolio_section_templates")
            .update(document)
            .eq("owner_id", user.id)
            .eq("revision", parsed.revision)
            .select("templates,revision")
            .maybeSingle();
    const conflict = {
      error: "Another tab changed your templates. Reload the library before saving.",
      ok: false as const,
    };
    if (result.error?.code === "23505") return conflict;
    if (result.error) throw new Error("storage");
    if (!result.data) return conflict;
    return {
      ok: true,
      revision: result.data.revision,
      templates: librarySchema.parse(result.data.templates),
    };
  } catch (error) {
    return failure(error);
  }
}
