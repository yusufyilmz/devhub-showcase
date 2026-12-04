import { z } from "zod";

import { AuthAccessError } from "@shared/auth";
import { pageLimits } from "@shared/config";
import { PageForgePersistenceError } from "@shared/lib/repositories/pageforge";
import { pageForgeIdSchema } from "@shared/lib/schemas/pageforge";
import {
  PageForgeEditError,
  pageForgeEditRequestSchema,
  savePageForgeEdits,
} from "@shared/lib/services/pageforge";

import { isPageForgeEnabled } from "./builder-access";
import { getPageForgeDraftRepository } from "./get-draft-repository";

const pageDraftScope = z.object({ pageId: pageForgeIdSchema, siteId: pageForgeIdSchema });

function pageDraftFailure(error: unknown) {
  if (error instanceof AuthAccessError) return { error: "Sign in to continue", status: 401 };
  if (error instanceof PageForgeEditError) return { error: error.message, status: 400 };
  if (error instanceof PageForgePersistenceError) {
    if (error.code === "PFG02") return { error: "PageForge draft writes are paused", status: 503 };
    switch (error.code) {
      case "P0002":
        return { error: "Page not found", status: 404 };
      case "42501":
        return { error: "Access denied", status: 403 };
      case "40001":
        return { error: "Page revision has changed", status: 409 };
      case "23505":
        return { error: "Request or section ID conflicts with an existing edit", status: 409 };
      case "22023":
      case "23514":
        return { error: "Invalid page document or section reference", status: 400 };
    }
  }
  return { error: "Page operation failed", status: 500 };
}

export async function loadPageDraft(scope: unknown) {
  if (!isPageForgeEnabled()) return { error: "Page not found", status: 404 };
  try {
    const repository = await getPageForgeDraftRepository();
    const path = pageDraftScope.safeParse(scope);
    const page = path.success ? await repository.readPage(path.data) : null;
    return page ?? { error: "Page not found", status: 404 };
  } catch (error) {
    return pageDraftFailure(error);
  }
}

export async function savePageDraft(scope: unknown, body: string) {
  if (!isPageForgeEnabled()) return { error: "Page not found", status: 404 };
  try {
    const repository = await getPageForgeDraftRepository();
    const path = pageDraftScope.safeParse(scope);
    if (!path.success) return { error: "Page not found", status: 404 };

    if (typeof body !== "string") return { error: "Invalid JSON", status: 400 };
    if (new TextEncoder().encode(body).byteLength > pageLimits.bytes) {
      return { error: "Edit exceeds 250000 bytes", status: 413 };
    }
    let input: unknown;
    try {
      input = JSON.parse(body);
    } catch {
      return { error: "Invalid JSON", status: 400 };
    }
    const edit = pageForgeEditRequestSchema.parse(input);
    return await savePageForgeEdits(repository, path.data, edit);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        error: "Invalid page edit",
        issues: error.issues.map(({ path, message }) => ({ message, path })),
        status: 400,
      };
    }
    return pageDraftFailure(error);
  }
}
