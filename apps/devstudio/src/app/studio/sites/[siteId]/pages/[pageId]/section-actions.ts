"use server";

import { headers } from "next/headers";

import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";

import { StudioAttemptLimit } from "@/features/assistant/services/studio-operation";

import {
  acceptPageLayout,
  proposePageLayout,
} from "../../../../../../features/pageforge/assistant/page-assistant";
import {
  acceptSectionCopy,
  proposeSectionCopy,
} from "../../../../../../features/pageforge/assistant/section-assistant";

type Scope = Parameters<typeof proposeSectionCopy>[0];

async function runEditorAction<T>(run: () => Promise<T>) {
  try {
    // Next checks mismatching hosts. Also reject an absent Origin before metering.
    const request = await headers();
    const host = request.get("x-forwarded-host") ?? request.get("host");
    const protocol = request.get("x-forwarded-proto") ?? "https";
    if (!host || request.get("origin") !== `${protocol}://${host}`)
      return { error: "unavailable" } as const;
    return await run();
  } catch (error) {
    if (error instanceof PageForgePersistenceError && error.code === "40001")
      return { error: "changed" } as const;
    return { error: "unavailable" } as const;
  }
}

export async function proposeSectionAction(scope: Scope, input: unknown) {
  return runEditorAction(() => proposeSectionCopy(scope, input));
}

export async function acceptSectionAction(scope: Scope, ticket: string) {
  return runEditorAction(async () => ({ section: await acceptSectionCopy(scope, ticket) }));
}

export async function proposePageAction(scope: Scope, input: unknown) {
  return runEditorAction(async () => {
    try {
      return await proposePageLayout(scope, input);
    } catch (error) {
      if (
        error instanceof StudioAttemptLimit ||
        (error instanceof Error &&
          error.message === "Premium access unavailable or allowance exhausted.")
      ) {
        return { error: "quota" } as const;
      }
      throw error;
    }
  });
}

export async function acceptPageAction(scope: Scope, ticket: string) {
  return runEditorAction(async () => ({ page: await acceptPageLayout(scope, ticket) }));
}
