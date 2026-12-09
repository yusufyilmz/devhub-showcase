const events = new Set([
  "auction.close.completed",
  "auction.close.failed",
  "auction.offer.accepted",
  "auction.offer.failed",
  "auction.offer.rejected",
  "auth.callback.completed",
  "auth.callback.failed",
  "auth.sign_in.completed",
  "auth.sign_in.failed",
  "order.delivery.failed",
  "order.payment.completed",
  "order.payment.failed",
  "telemetry.synthetic.failed",
]);

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const token = /^[a-z0-9_]{1,64}$/;
const label = /^[a-zA-Z0-9._-]{1,80}$/;

export type SafeEvent = {
  durationMs?: number;
  environment: string;
  errorCode?: string;
  event: string;
  operation: string;
  outcome: "failure" | "rejected" | "success";
  release: string;
  requestId: string;
};

export type TelemetryContext = {
  destination?: string;
  environment: string;
  fetchImpl?: typeof fetch;
  release: string;
};

function matches(value: unknown, pattern: RegExp): value is string {
  return typeof value === "string" && pattern.test(value);
}

function readDuration(value: unknown) {
  if (value === undefined) return undefined;
  if (typeof value !== "number" || !Number.isInteger(value) || value < 0 || value > 600_000) {
    return null;
  }
  return value;
}

export function sanitizeEvent(input: Record<string, unknown>): SafeEvent | null {
  const { environment, errorCode, event, operation, outcome, release, requestId } = input;
  const durationMs = readDuration(input.durationMs);
  if (typeof event !== "string" || !events.has(event)) return null;
  if (outcome !== "failure" && outcome !== "rejected" && outcome !== "success") return null;
  if (!matches(operation, token) || !matches(requestId, uuid)) return null;
  if (!matches(environment, label) || !matches(release, label)) return null;
  if (errorCode !== undefined && !matches(errorCode, token)) return null;
  if (durationMs === null) return null;
  return {
    environment,
    event,
    operation,
    outcome,
    release,
    requestId,
    ...(typeof errorCode === "string" ? { errorCode } : {}),
    ...(durationMs === undefined ? {} : { durationMs }),
  };
}

async function postEvent(event: SafeEvent, destination: string, fetchImpl: typeof fetch) {
  if (!destination.startsWith("https://")) return;
  await fetchImpl(destination, {
    body: JSON.stringify(event),
    headers: { "content-type": "application/json" },
    method: "POST",
    signal: AbortSignal.timeout(1500),
  }).catch(() => undefined);
}

export async function publishOperationalEvent(
  input: Record<string, unknown>,
  context: TelemetryContext,
) {
  const event = sanitizeEvent({
    ...input,
    environment: context.environment,
    release: context.release,
  });
  if (!event) return null;
  if (context.destination) await postEvent(event, context.destination, context.fetchImpl ?? fetch);
  return event;
}

export async function reportSyntheticFailure(
  context: Required<Pick<TelemetryContext, "destination" | "environment" | "release">> &
    Pick<TelemetryContext, "fetchImpl"> & { requestId: string },
) {
  const event = await publishOperationalEvent(
    {
      errorCode: "synthetic_failure",
      event: "telemetry.synthetic.failed",
      operation: "synthetic_probe",
      outcome: "failure",
      requestId: context.requestId,
    },
    context,
  );
  if (!event) throw new Error("Synthetic telemetry event was rejected");
  return event;
}
