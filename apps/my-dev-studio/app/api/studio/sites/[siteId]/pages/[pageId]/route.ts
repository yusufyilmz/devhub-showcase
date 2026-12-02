import { z } from "zod";

import { AuthAccessError, sameOrigin } from "@shared/auth";
import { pageLimits } from "@shared/config";
import { PageForgePersistenceError } from "@shared/lib/repositories/pageforge";
import { pageForgeIdSchema } from "@shared/lib/schemas/pageforge";
import {
  PageForgeEditError,
  pageForgeEditRequestSchema,
  savePageForgeEdits,
} from "@shared/lib/services/pageforge";

import { isPageForgeEnabled } from "@/services/pageforge/builder-access";
import { getPageForgeDraftRepository } from "@/services/pageforge/get-draft-repository";

const path = z.object({ pageId: pageForgeIdSchema, siteId: pageForgeIdSchema });
type Context = { params: Promise<z.input<typeof path>> };

function reply(value: unknown, status = 200) {
  return Response.json(value, {
    headers: { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" },
    status,
  });
}

function failure(error: unknown) {
  if (error instanceof AuthAccessError) return reply({ error: "Sign in to continue" }, 401);
  if (error instanceof PageForgeEditError) return reply({ error: error.message }, 400);
  if (error instanceof PageForgePersistenceError) {
    switch (error.code) {
      case "P0002":
        return reply({ error: "Page not found" }, 404);
      case "42501":
        return reply({ error: "Access denied" }, 403);
      case "40001":
        return reply({ error: "Page revision has changed" }, 409);
      case "23505":
        return reply({ error: "Request or section ID conflicts with an existing edit" }, 409);
      case "22023":
      case "23514":
        return reply({ error: "Invalid page document or section reference" }, 400);
    }
  }
  return reply({ error: "Page operation failed" }, 500);
}

export async function GET(_request: Request, { params }: Context) {
  if (!isPageForgeEnabled()) return reply({ error: "Page not found" }, 404);
  try {
    const repository = await getPageForgeDraftRepository();
    const scope = path.safeParse(await params);
    if (!scope.success) return reply({ error: "Page not found" }, 404);
    const page = await repository.readPage(scope.data);
    return page ? reply(page) : reply({ error: "Page not found" }, 404);
  } catch (error) {
    return failure(error);
  }
}

export async function PATCH(request: Request, { params }: Context) {
  if (!isPageForgeEnabled()) return reply({ error: "Page not found" }, 404);
  if (!sameOrigin(request)) return reply({ error: "Invalid request origin" }, 403);
  try {
    const repository = await getPageForgeDraftRepository();
    const scope = path.safeParse(await params);
    if (!scope.success) return reply({ error: "Page not found" }, 404);

    const maxBytes = pageLimits.bytes;
    if (Number(request.headers.get("content-length")) > maxBytes) {
      return reply({ error: "Edit exceeds 250000 bytes" }, 413);
    }
    const body = await request.text();
    if (new TextEncoder().encode(body).byteLength > maxBytes) {
      return reply({ error: "Edit exceeds 250000 bytes" }, 413);
    }
    let input: unknown;
    try {
      input = JSON.parse(body);
    } catch {
      return reply({ error: "Invalid JSON" }, 400);
    }
    const edit = pageForgeEditRequestSchema.safeParse(input);
    if (!edit.success) return invalidEdit(edit.error);
    try {
      return reply(await savePageForgeEdits(repository, scope.data, edit.data));
    } catch (error) {
      if (error instanceof z.ZodError) return invalidEdit(error);
      throw error;
    }
  } catch (error) {
    return failure(error);
  }
}

function invalidEdit(error: z.ZodError) {
  return reply(
    {
      error: "Invalid page edit",
      issues: error.issues.map(({ path, message }) => ({ message, path })),
    },
    400,
  );
}
