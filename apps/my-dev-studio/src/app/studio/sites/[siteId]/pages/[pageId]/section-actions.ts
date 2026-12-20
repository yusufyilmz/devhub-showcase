"use server";

import { headers } from "next/headers";

import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";

import {
  acceptSectionCopy,
  proposeSectionCopy,
} from "@/features/pageforge/assistant/section-assistant";

type Scope = Parameters<typeof proposeSectionCopy>[0];

async function runSectionAction<T>(run: () => Promise<T>) {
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
  return runSectionAction(() => proposeSectionCopy(scope, input));
}

export async function acceptSectionAction(scope: Scope, ticket: string) {
  return runSectionAction(async () => ({ section: await acceptSectionCopy(scope, ticket) }));
}
