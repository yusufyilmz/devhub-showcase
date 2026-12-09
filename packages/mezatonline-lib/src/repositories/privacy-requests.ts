import type { SupabaseClient } from "@supabase/supabase-js";

export const privacyRequestKinds = [
  "access",
  "correction",
  "deletion",
  "objection",
  "other",
] as const;

export type PrivacyRequestKind = (typeof privacyRequestKinds)[number];

export type PrivacyRequest = {
  created_at: string;
  kind: PrivacyRequestKind;
  request_id: string;
  status: "fulfilled" | "identity_checked" | "received" | "refused";
};

export function submitPrivacyRequest(
  client: SupabaseClient,
  request: { kind: PrivacyRequestKind; note: string },
) {
  return client.rpc("submit_privacy_request", request);
}

export function readMyPrivacyRequests(client: SupabaseClient) {
  return client.rpc("read_my_privacy_requests").returns<PrivacyRequest[]>();
}
