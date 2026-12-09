import { telemetryContext } from "@shared/env/mezatonline";
import { publishOperationalEvent } from "@shared/mezatonline-lib/services/telemetry";

export function emitOperationalEvent(input: Record<string, unknown>) {
  return publishOperationalEvent(input, telemetryContext());
}
