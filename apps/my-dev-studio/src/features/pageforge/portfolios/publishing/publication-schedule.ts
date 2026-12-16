import { runSchedule } from "@/features/pageforge/portfolios/publishing/get-schedule-handlers";

/** Schedule status for the confirmed workspace, or the managed portfolio the caller may manage. */
export function loadPublicationSchedule(managedId?: string) {
  return runSchedule("GET", async () => "", managedId);
}

/**
 * Creates or cancels a scheduled publication. The `kind` picks the operation; every other field is
 * forwarded unchanged so the strict schema in the shared service rejects injected fields such as a
 * profile id.
 */
export function changePublicationSchedule(managedId: string | undefined, input: unknown) {
  const { kind, ...body } = isRecord(input) ? input : {};
  if (kind === "create") return runSchedule("POST", async () => JSON.stringify(body), managedId);
  if (kind === "cancel") return runSchedule("DELETE", async () => JSON.stringify(body), managedId);
  return Promise.resolve({ error: "Invalid schedule request.", ok: false as const, status: 400 });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
